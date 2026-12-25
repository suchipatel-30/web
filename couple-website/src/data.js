// EDIT EVERYTHING HERE. Photo numbers match public/images/<n>.jpg
export const PASSWORD = '3018'
export const welcome = { title: 'Hello, my love', body: 'I wanted to make you a place that holds a little of everything: our photos, our jokes, and the things I forget to say out loud. Take your time. It is all yours.', sign: 'Forever yours' }
export const gallery = [2,3,4,5,6,7].map(n => ({ n, caption: `Caption for photo ${n}`, date: 'Add date' }))
export const timeline = [[8,'The day we met'],[9,'Our first date'],[10,'The day I knew']].map(([n,caption]) => ({ n, caption, date: 'Add date' }))
export const sliders = [['wide',[11,12,13,14]],['polaroid',[17,18,19,20]],['portrait',[21,22,23,24]]].map(([type, ns]) => ({ type, items: ns.map(n => ({ n, caption: `A little memory, no. ${n}` })) }))
export const reasons = ['your smile','the way you listen','your silly laugh','how you care','your stubborn heart','your hugs','how you say my name','your courage','the way you make ordinary days good','your kindness','your sleepy voice','simply because you are you'].map(r => `I love ${r}.`)
export const secrets = [
 ['Open When You Miss Me','Close your eyes. I am thinking of you too.'],
 ['Open When You’re Sad','You do not have to be okay right now. I am here.'],
 ['Open When You Need a Hug','Wrap your arms around yourself. That one is from me.'],
 ['Open When You Can’t Sleep','Breathe slowly and remember our favourite day.'],
 ['Open When You Need to Remember How Special You Are','There is nobody like you, and I noticed.'],
 ['A Message Just for You','I would choose you again.']]
export const banter = [
 { n: 15, lines: ['I am not hungry.', 'So I should not order fries?', 'Order two.'] },
 { n: 16, lines: ['Are you ready?', 'Five minutes!', 'You said that an hour ago.'] }]
export const longLetter = 'My dearest,\n\nSome days I cannot find the right words, so I am writing them down where they can stay. Thank you for your patience, your laughter and the way you make life feel softer.\n\nI do not promise perfect days. I promise to keep showing up, to say sorry, and to hold your hand through all of them.'
export const loveQuiz = [
 { q: 'Who fell in love first?', a: ['Me','You','Both at once'], c: 0 },
 { q: 'Who is more dramatic?', a: ['Me','You'], c: 1 },
 { q: 'Who says sorry first?', a: ['Me','You'], c: 0 },
 { q: 'Who is more stubborn?', a: ['Me','You'], c: 1 },
 { q: 'What is our favourite memory?', a: ['First date','That long drive','A random evening'], c: 1 },
 { q: 'Who misses the other more?', a: ['Me','You','It is a tie'], c: 2 }]
export const knowMe = [
 { q: 'My comfort food?', a: ['Pizza','Maggi','Ice cream'], c: 1 },
 { q: 'My perfect evening?', a: ['A walk with you','A party','Sleeping early'], c: 0 },
 { q: 'What makes me smile fastest?', a: ['Gifts','Your message','Weekends'], c: 1 }]
