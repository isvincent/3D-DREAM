const $ = selector => document.querySelector(selector);
const dialog = $('#pwa-dialog');
const status = $('#pwa-status');
const detail = $('#pwa-detail');
const installButton = $('#pwa-install');
const updateButton = $('#pwa-update');
let registration;
let installPrompt;
let updateRequested = false;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function showInstallState() {
  installButton.hidden = !installPrompt || standalone();
  $('#pwa-install-help').textContent = standalone()
    ? '你正在獨立視窗中使用教材。'
    : installPrompt
      ? '可以把教材加入桌面或主畫面，之後從圖示開啟。'
      : '若瀏覽器提供「安裝應用程式」或「加入主畫面」，可從選單使用；iPhone／iPad可從Safari分享選單加入主畫面。';
}

function showUpdate() {
  updateButton.hidden = !registration?.waiting;
  $('#pwa-open').classList.toggle('update-ready', Boolean(registration?.waiting));
  $('#pwa-update-note').hidden = !registration?.waiting;
}

function queryWorker(worker) {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timeout = setTimeout(() => {channel.port1.close(); reject(Error('Offline check timed out'));}, 5000);
    channel.port1.onmessage = event => {clearTimeout(timeout); channel.port1.close(); resolve(event.data);};
    worker.postMessage({type: 'OFFLINE_STATUS'}, [channel.port2]);
  });
}

async function checkOffline() {
  if (!registration?.active) return;
  try {
    const result = await queryWorker(registration.active);
    const ready = result.cached === result.total;
    status.textContent = ready ? '離線教材已就緒' : '離線教材尚未完整儲存';
    status.dataset.ready = String(ready);
    detail.textContent = `${result.cached}／${result.total}項資源・約${(result.bytes / 1024 / 1024).toFixed(1)} MB。${ready ? '可離線閱讀課文、使用練習及3D場景。' : '請連線後重新檢查，或關閉教材後再開啟。'}`;
    $('#pwa-version').textContent = `教材版本 ${result.version}`;
  } catch {
    status.textContent = '目前無法確認離線狀態';
    detail.textContent = '仍可繼續使用教材。請稍後連線，再按「檢查離線教材」。';
  }
}

function showNetwork() {
  $('#pwa-network').textContent = navigator.onLine ? '裝置目前顯示已連線' : '裝置目前顯示離線';
}

$('#pwa-open').addEventListener('click', () => {
  showInstallState(); showUpdate(); showNetwork();
  dialog.showModal();
  checkOffline();
});
$('#pwa-close').addEventListener('click', () => dialog.close());
$('#pwa-check').addEventListener('click', async event => {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    if (registration && navigator.onLine) await registration.update();
    await checkOffline();
  } catch { detail.textContent = '目前無法取得新版本，可繼續使用已儲存的教材。'; }
  finally { button.disabled = false; showUpdate(); }
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  await prompt.prompt();
  await prompt.userChoice;
  showInstallState();
});
updateButton.addEventListener('click', () => {
  if (!registration?.waiting) return;
  updateRequested = true;
  updateButton.disabled = true;
  updateButton.textContent = '正在更新教材……';
  registration.waiting.postMessage({type: 'ACTIVATE_UPDATE'});
});
window.addEventListener('beforeinstallprompt', event => {event.preventDefault(); installPrompt = event; showInstallState();});
window.addEventListener('appinstalled', () => {installPrompt = null; showInstallState();});
window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);
showInstallState(); showNetwork();

if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updateRequested) location.reload();
    else checkOffline();
  });
  try {
    const scopeURL = new URL('./', import.meta.url).href;
    const existing = await navigator.serviceWorker.getRegistration(scopeURL);
    registration = existing?.scope === scopeURL
      ? existing
      : await navigator.serviceWorker.register('./service-worker.js', {scope: './', updateViaCache: 'none'});
    showUpdate();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => {
        if (worker.state === 'installed') {showUpdate(); checkOffline();}
        if (worker.state === 'redundant' && !registration.active) {
          status.textContent = '離線教材下載未完成';
          detail.textContent = '請保持網路連線，重新整理後再試。';
        }
      });
    });
    navigator.serviceWorker.ready.then(ready => {registration = ready; checkOffline(); showUpdate();});
    // Existing offline lessons stay usable even when a background update fails.
    if (existing === registration && navigator.onLine) registration.update().catch(() => {});
  } catch {
    status.textContent = '這個瀏覽環境未能啟用離線教材';
    detail.textContent = '可繼續線上學習；請在支援的瀏覽器，以HTTPS或本機伺服器開啟。';
  }
} else {
  status.textContent = '目前使用線上教材模式';
  detail.textContent = '安裝與離線學習需使用支援的瀏覽器，以HTTPS或localhost開啟。';
}
