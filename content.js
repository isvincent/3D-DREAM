export const sources={
 march:{label:'National Park Service · The March on Washington',url:'https://www.nps.gov/articles/march-on-washington.htm'},
 speech:{label:'Stanford King Institute · I Have a Dream',url:'https://kinginstitute.stanford.edu/i-have-dream'},
 program:{label:'National Archives · The official 1963 program',url:'https://www.archives.gov/milestone-documents/official-program-for-the-march-on-washington'},
 building:{label:'National Park Service · Lincoln Memorial',url:'https://www.nps.gov/linc/learn/historyculture/exterior-features.htm'},
 monument:{label:'National Park Service · Washington Monument',url:'https://www.nps.gov/places/000/washington-monument.htm'}
};
export const stops=[
 {id:'king',short:'The speaker',title:'Meet Martin Luther King Jr.',subtitle:'A voice for equal rights',icon:'mic',anchor:[-413.8,12,1],map:44,position:[-407,10.6,6.8],target:[-413.8,9.05,0],source:'speech',
 text:'On August 28, 1963, Martin Luther King Jr. spoke here. He asked people to work for freedom and equal rights. He believed that peaceful action could change society.',zh:'1963 年 8 月 28 日，馬丁路德金恩在此呼籲自由與平等，以和平行動改變社會。',
 prompt:'Look at the crowd. How would you feel if you had to speak to so many people?',language:'I would feel ___ because ___.',interaction:'speaker'},
 {id:'memorial',short:'The memorial',title:'Why speak at this place?',subtitle:'Lincoln Memorial · the west end',icon:'building',anchor:[-441,35,0],map:29,position:[-365,50,75],target:[-437,17,0],source:'building',
 text:'The Lincoln Memorial remembers President Abraham Lincoln. Its 36 outer columns stand for the states in the country when Lincoln died. This place connects the speech to an earlier struggle for freedom.',zh:'林肯紀念堂外圍有 36 根柱子，代表林肯去世時的州數，讓演講與更早的自由奮鬥產生連結。',
 prompt:'Describe the building. What can you see in front of it?',language:'There are ___ in front of the memorial.',interaction:'light'},
 {id:'pool',short:'The Reflecting Pool',title:'See the scene from the water',subtitle:'Between the memorial and the monument',icon:'water',anchor:[-155,3,0],map:100,position:[-200,28,97],target:[-360,15,0],source:'march',
 text:'The long pool lies east of the Lincoln Memorial. During the march, people gathered around it. Look west to see the memorial. Look east to see the Washington Monument.',zh:'倒影池位於林肯紀念堂東方，大遊行的人群在周圍聚集。向西可見紀念堂，向東可見華盛頓紀念碑。',
 prompt:'Practice giving directions from the pool to the memorial.',language:'Walk west along the pool. The memorial is in front of you.',interaction:'wind'},
 {id:'monument',short:'The monument',title:'Follow the march',subtitle:'Washington Monument · to the east',icon:'monument',anchor:[912,173,0],map:211,position:[1130,155,240],target:[912,68,0],source:'program',
 text:'People first gathered near the Washington Monument. They then walked towards the Lincoln Memorial. The march called for both jobs and freedom. Fair work was an important part of the day.',zh:'參與者先在華盛頓紀念碑附近集合，再走向林肯紀念堂。活動同時訴求工作與自由。',
 prompt:'What did people want? Answer with two ideas.',language:'They wanted ___ and ___.',interaction:'route'},
 {id:'volunteer',short:'A marcher',title:'Listen to a marcher',subtitle:'An imagined conversation · based on the event',icon:'people',anchor:[-362,6,40],map:53,position:[-358,3.2,45],target:[-363,1.35,40],source:'march',
 text:'About 250,000 people attended the march. They came from many places. Volunteers helped people travel, find their way and stay safe. Select a question to practice a short conversation.',zh:'約 25 萬人參與活動，志工協助交通、指引及秩序。這段對話是教學創作，不是歷史人物的原話。',
 prompt:'Ask one question. Listen, then say the answer in your own words.',language:'Why did you come to the march?',interaction:'conversation'},
 {id:'radio',short:'Behind the sound',title:'Help the message travel',subtitle:'Interactive teaching model',icon:'radio',anchor:[-382,5,-38],map:48,position:[-370,9,-18],target:[-383,2.2,-38],source:'program',
 text:'A large crowd needs a good sound system. This model lets you move a sign and change the speaker volume. The screen shows a live sound level when the soundscape is on.',zh:'大型集會需要擴音設備。此處提供器材教學模型，可以調整音量並搬動標語牌。',
 prompt:'Explain how this object helps the crowd.',language:'The speakers help people hear the message.',interaction:'equipment'}
];
export const vocabulary=[
 {word:'equal',ipa:'/ˈiː.kwəl/',part:'adjective',definition:'having the same rights, value or chances',zh:'平等的',collocation:'equal rights · an equal chance',example:'Every student should have an equal chance to learn.',translation:'每位學生都應有平等的學習機會。'},
 {word:'freedom',ipa:'/ˈfriː.dəm/',part:'noun',definition:'the right to live, speak or act without unfair control',zh:'自由',collocation:'freedom of speech · fight for freedom',example:'Freedom of speech allows people to share their ideas.',translation:'言論自由讓人們能分享自己的想法。'},
 {word:'rights',ipa:'/raɪts/',part:'plural noun',definition:'things that every person should be allowed to have or do',zh:'權利',collocation:'human rights · protect people’s rights',example:'We must protect the rights of every person.',translation:'我們必須保護每個人的權利。'},
 {word:'promise',ipa:'/ˈprɒm.ɪs/',part:'noun / verb',definition:'something you say you will certainly do',zh:'承諾',collocation:'make a promise · keep a promise',example:'If you make a promise, you should try to keep it.',translation:'作出承諾後，應努力遵守。'},
 {word:'justice',ipa:'/ˈdʒʌs.tɪs/',part:'noun · topic word',definition:'fair treatment of people',zh:'正義；公平待遇',collocation:'social justice · demand justice',example:'The group works for justice in the community.',translation:'這個團體為社區的公平正義努力。'},
 {word:'peaceful',ipa:'/ˈpiːs.fəl/',part:'adjective',definition:'not using violence or fighting',zh:'和平的',collocation:'a peaceful protest · a peaceful change',example:'They joined a peaceful protest in the city.',translation:'他們參與了城市中的和平抗議。'},
 {word:'protest',ipa:'/ˈprəʊ.test/',part:'noun',definition:'an action that shows you strongly disagree with something',zh:'抗議',collocation:'hold a protest · a protest march',example:'The protest asked for better working conditions.',translation:'這場抗議要求更好的工作條件。'},
 {word:'struggle',ipa:'/ˈstrʌɡ.əl/',part:'noun / verb',definition:'a long, difficult effort to achieve something',zh:'奮鬥；努力',collocation:'the struggle for freedom · struggle to change',example:'Their struggle for fair treatment continued for years.',translation:'他們為公平待遇持續奮鬥多年。'},
 {word:'community',ipa:'/kəˈmjuː.nə.ti/',part:'noun',definition:'people who live in the same area or share something',zh:'社區；社群',collocation:'a local community · support the community',example:'Our community welcomes people from different backgrounds.',translation:'我們的社區歡迎不同背景的人。'},
 {word:'character',ipa:'/ˈkær.ək.tər/',part:'noun',definition:'the qualities that show what a person is really like',zh:'品格；個性',collocation:'a strong character · judge someone’s character',example:'Her honest actions show her character.',translation:'她誠實的行動展現了她的品格。'},
 {word:'nation',ipa:'/ˈneɪ.ʃən/',part:'noun',definition:'a country and its people',zh:'國家；國民',collocation:'across the nation · a nation’s future',example:'People across the nation listened to the news.',translation:'全國各地的人收聽新聞。'},
 {word:'hope',ipa:'/həʊp/',part:'noun / verb',definition:'a feeling that something good can happen',zh:'希望',collocation:'hope for change · give people hope',example:'The students hope that their ideas will make a difference.',translation:'學生們希望自己的想法能帶來改變。'},
 {word:'dream',ipa:'/driːm/',part:'noun / verb',definition:'something you want very much to happen in the future',zh:'夢想',collocation:'follow a dream · a dream for the future',example:'My dream is to make our town a friendlier place.',translation:'我的夢想是讓家鄉成為更友善的地方。'},
 {word:'respect',ipa:'/rɪˈspekt/',part:'noun / verb',definition:'to treat someone as important and valuable',zh:'尊重',collocation:'show respect · treat others with respect',example:'We can show respect by listening carefully.',translation:'我們可以透過仔細傾聽來表達尊重。'},
 {word:'march',ipa:'/mɑːtʃ/',part:'noun / verb',definition:'a walk by a large group to show support or ask for change',zh:'遊行；行進',collocation:'go on a march · march for freedom',example:'They joined a march to ask for fair treatment.',translation:'他們參與遊行以要求公平待遇。'},
 {word:'memorial',ipa:'/məˈmɔː.ri.əl/',part:'noun · topic word',definition:'a building or object that helps people remember a person or event',zh:'紀念堂；紀念物',collocation:'a memorial to someone · visit a memorial',example:'The memorial helps us remember an important part of history.',translation:'這座紀念物幫助我們記住重要的歷史。'},
 {word:'racism',ipa:'/ˈreɪ.sɪ.zəm/',part:'noun · topic word',definition:'unfair treatment of people because of their race',zh:'種族歧視',collocation:'fight racism · speak out against racism',example:'Students discussed ways to speak out against racism.',translation:'學生討論如何挺身反對種族歧視。'},
 {word:'segregation',ipa:'/ˌseɡ.rɪˈɡeɪ.ʃən/',part:'noun · topic word',definition:'a system that forces different groups to live or use services separately',zh:'隔離；種族隔離',collocation:'racial segregation · end segregation',example:'The movement worked to end racial segregation.',translation:'這項運動致力結束種族隔離。'},
 {word:'discrimination',ipa:'/dɪˌskrɪm.ɪˈneɪ.ʃən/',part:'noun · topic word',definition:'treating a person unfairly because of their race, age or another quality',zh:'歧視',collocation:'face discrimination · fight discrimination',example:'No student should face discrimination at school.',translation:'任何學生都不該在學校遭到歧視。'},
 {word:'dignity',ipa:'/ˈdɪɡ.nə.ti/',part:'noun · topic word',definition:'the value of a person that deserves respect',zh:'尊嚴',collocation:'with dignity · respect human dignity',example:'Every person should be treated with dignity.',translation:'每個人都應獲得有尊嚴的對待。'},
 {word:'transform',ipa:'/trænsˈfɔːm/',part:'verb · topic word',definition:'to change something completely',zh:'轉變',collocation:'transform A into B · transform a community',example:'The volunteers transformed an empty room into a library.',translation:'志工把空房間改造成圖書館。'},
 {word:'oppression',ipa:'/əˈpreʃ.ən/',part:'noun · topic word',definition:'cruel and unfair control over people',zh:'壓迫',collocation:'freedom from oppression · fight oppression',example:'The speech calls for freedom from oppression.',translation:'演講呼籲擺脫壓迫、獲得自由。'},
 {word:'despair',ipa:'/dɪˈspeər/',part:'noun · topic word',definition:'a feeling that there is no hope',zh:'絕望',collocation:'a feeling of despair · from despair to hope',example:'Support from her friends helped her move from despair to hope.',translation:'朋友的支持幫助她從絕望走向希望。'},
 {word:'join hands',ipa:'/dʒɔɪn hændz/',part:'phrase',definition:'to hold hands; also, to work together',zh:'牽手；攜手合作',collocation:'join hands with someone · join hands to help',example:'The two groups joined hands to improve their town.',translation:'兩個團體攜手改善城鎮。'},
 {word:'deliver a speech',ipa:'/dɪˈlɪv.ər ə spiːtʃ/',part:'phrase',definition:'to give a speech to an audience',zh:'發表演說',collocation:'deliver a historic speech · deliver a short speech',example:'Our teacher asked us to deliver a short speech about fairness.',translation:'老師請我們發表關於公平的簡短演講。'},
 {word:'turn out',ipa:'/tɜːn aʊt/',part:'phrasal verb',definition:'to happen or be discovered in a particular way',zh:'結果是；最後成為',collocation:'turn out to be · it turned out that',example:'The difficult project turned out to be a useful lesson.',translation:'這個困難的專案最後成為寶貴的一課。'},
 {word:'within',ipa:'/wɪˈðɪn/',part:'preposition',definition:'before the end of a period of time; inside a limit',zh:'在……之內',collocation:'within a few years · within an hour',example:'The class finished the activity within twenty minutes.',translation:'全班在二十分鐘內完成活動。'},
 {word:'injustice',ipa:'/ɪnˈdʒʌs.tɪs/',part:'noun · topic word',definition:'a situation in which people are treated unfairly',zh:'不公不義',collocation:'fight injustice · speak against injustice',example:'The marchers wanted to end injustice in their society.',translation:'遊行者希望終結社會中的不公不義。'}
];
export const quizzes=[
 {type:'READING',question:'What was the main goal of the March on Washington?',choices:['To ask for jobs and equal rights','To open a new memorial','To celebrate a sports event'],correct:0,explanation:'The march brought people together to ask for fair jobs and civil rights.'},
 {type:'READING',question:'Why does the course text repeat “one hundred years later”?',choices:['To show that all problems had ended','To stress that unfair treatment still continued','To describe the age of the memorial'],correct:1,explanation:'The repeated phrase stresses that the promise of freedom was still unfinished.'},
 {type:'VOCABULARY',question:'Choose the correct phrase: King ___ a historic speech.',choices:['did','made up','delivered'],correct:2,explanation:'“Deliver a speech” is a formal way of saying “give a speech”.'},
 {type:'LISTENING',question:'Listen without reading. Why are the students meeting?',audio:'The students are meeting because they want to make their school a fairer place. They plan to listen to different opinions and suggest peaceful changes.',choices:['To prepare for an exam','To help make their school fairer','To choose a new sports team'],correct:1,explanation:'The speaker says that the students want to make their school a fairer place.'},
 {type:'LANGUAGE',question:'Complete: Judge people not by their clothes ___ by their actions.',choices:['but','because','so'],correct:0,explanation:'“Not A but B” contrasts two matching ideas: not by their clothes, but by their actions.'},
 {type:'READING',question:'In “a stone of hope”, the stone is…',choices:['a real object for the audience','an image of hope within a difficult situation','part of the memorial building'],correct:1,explanation:'This metaphor makes the idea of hope easier to picture. It is not a description of a real stone.'},
 {type:'LISTENING',question:'Listen. Where should the visitor go?',audio:'You are standing beside the Reflecting Pool. To reach the Lincoln Memorial, walk west along the water. You will see the large building at the end.',choices:['East, to the Washington Monument','North, into the trees','West, along the pool'],correct:2,explanation:'The directions say “walk west along the water” to reach the Lincoln Memorial.'},
 {type:'VOCABULARY',question:'A peaceful protest is one that…',choices:['has no clear message','does not use violence','happens only at night'],correct:1,explanation:'“Peaceful” describes an action that does not use violence.'}
];
export const builders=[
 {tokens:['We','should','treat','everyone','with','respect.'],hint:'Give advice using “should”.',zh:'我們應該尊重每個人。'},
 {tokens:['They','worked','together','to','make','a','difference.'],hint:'Explain the purpose of an action.',zh:'他們共同努力帶來改變。'},
 {tokens:['I','hope','our','school','will','be','fairer.'],hint:'Describe a hope for the future.',zh:'我希望我們的學校將更公平。'},
 {tokens:['We','can','disagree','without','being','unkind.'],hint:'Use “without” + an -ing form.',zh:'我們可以意見不同而不失友善。'}
];
export const conversations=[
 {question:'Why are you here?',answer:'I am here because I believe everyone deserves fair treatment. I want my children to have equal chances.'},
 {question:'How did people get here?',answer:'People traveled by bus, train, car and plane. Many groups worked together to help them come.'},
 {question:'What can I do to help?',answer:'Listen to people with different experiences. Treat others with respect. Work with your community to make a fairer future.'}
];
