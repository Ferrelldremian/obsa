// DREX Tech: short, plain articles about how computers and the internet work. Own words, written by Claude for DREX, 31 December 2026.
// ## heading, - list item, 1. numbered, > step > step (a row of steps), ! tip, ? question | answer, **bold**, `code`
// c = the word on the cover, g = group. New articles go at the TOP. Never change an id: saved and finished articles are kept by id.
window.TECH = [
{ id: "ai-chat", c: "AI", g: "AI", n: "How AI chatbots really work", s: "They guess the next bit of text. That simple idea goes a very long way.", b: `
You type a question and a chatbot answers in full sentences. It feels like somebody is in there. What happens underneath is stranger and simpler: the program works out **which piece of text should come next**, adds it, then does it again.
## Text turns into numbers
A computer can't read words. So your message is cut into small pieces called **tokens**. A token is a short word or part of a long one. Every token becomes a list of numbers that stands for how it is used. Words used in similar ways end up with similar numbers.
> Your message > Tokens > Numbers > Model > Next token
## Learning from a mountain of text
The model is a huge set of numbers called **weights**. In training it reads enormous amounts of text with the next piece hidden. It guesses, checks, and nudges its weights to be a little less wrong. After billions of nudges it has picked up grammar, facts, styles and a lot of reasoning, because all of those help you guess what comes next.
After that, people train it further to be helpful, to follow instructions and to refuse harmful things.
## Why it makes things up
The model aims for text that fits. Most of the time the fitting answer is also the true one. When it doesn't know, a wrong answer can fit just as smoothly. That is called a **hallucination**, and it sounds as confident as a real fact.
- Check names, dates, numbers and quotes
- Ask where a claim comes from, then open the source yourself
- Give it your notes or the text to work from, so it has less to guess
## Getting better answers
Say who it is for, what you already know, and what a good answer looks like. "Explain osmosis" gets you a textbook. "I'm revising for IGCSE Biology and keep mixing up osmosis and diffusion, give me one example of each and then test me" gets you a tutor.
! Don't paste passwords, ID numbers or other people's private things into any chatbot.
? What is a hallucination in AI? | A wrong answer that sounds right, because the model picks text that fits, not text it has checked.` },

{ id: "page-load", c: "WWW", g: "Internet", n: "What happens when you open a website", s: "Six jobs, dozens of computers, usually under a second.", b: `
You tap a link. A moment later there's a page. In between, your phone asked for directions, shook hands with a computer that may be on another continent, and built the page from a pile of files.
> Address > DNS > Connect > Ask > Files > Page
## 1. Finding the address
Computers find each other by **IP address**, a number such as \`203.0.113.7\`. You typed a name. So your phone asks a **DNS** server, the internet's phone book, which number belongs to that name. It remembers the answer for a while, so next time is quicker.
## 2. Shaking hands
Your phone contacts that number and both sides agree to talk. With **https** they also agree on a secret key, so everything after that is scrambled for anybody listening in between.
## 3. Asking
The browser sends a request: "GET me this page". The server answers with a code first.
- **200**: here it is
- **301**: it moved, look over there
- **404**: no such page
- **500**: the server itself broke
## 4. Building the page
The first file is **HTML**, the words and structure. It mentions other files: **CSS** for how it looks, **JavaScript** for what it does, and pictures. The browser fetches those too, works out where everything goes, and paints it.
## Why some pages are slow
Usually it isn't your internet. It's big pictures, too much JavaScript and too many files from other companies, such as ads and trackers. A page can be a few hundred kilobytes or ten megabytes and look the same.
! On a computer, press F12 and open the Network tab, then reload. You'll see every file arrive.
? Your friend sees error 404 and you see error 500. Whose fault is each? | 404 usually means the address is wrong or the page is gone. 500 means the server had a problem.` },

{ id: "passwords", c: "****", g: "Staying safe", n: "Passwords: what matters and what doesn't", s: "Long beats clever. Different beats both.", b: `
Most accounts aren't broken into by somebody guessing. They're opened with a password that **leaked from another site**. That one fact tells you nearly everything about how to do this well.
## Different everywhere
When a site gets hacked, its list of emails and passwords is often traded. Programs then try the same pair on email, games, shops and social media. If you use one password everywhere, one weak site opens all of them.
## Long beats clever
\`P@ssw0rd!\` looks tricky, but swapping letters for symbols is the first thing guessing programs try. Length helps far more. Four or five random words, such as \`tiger-lamp-orbit-soup\`, are longer, harder to guess and easier to remember. Make up your own, of course.
## Let something else remember
Nobody can remember fifty different passwords. A **password manager** can. There's one built into your phone or browser. You remember one strong password, and it makes and fills in the rest.
## What the website keeps
A good site never stores your password. It stores a **hash**: the password after being put through a one-way blender. When you log in, it blends what you typed and compares. That's why a site can only let you **reset** a password and can't tell you the old one. If a site emails you your old password, it's storing it badly.
> Password > Hash > Compare > Let in
## The second lock
Turn on **two-step login** for your email first, because every other reset link goes there. An app that shows codes is safer than SMS. **Passkeys** are safer again: your phone proves it's you with your face or finger, and there's no password to steal.
! Nobody honest will ever ask you for a login code. Whoever asks is trying to get in at that very moment.
? Why is your email the most important account to protect? | Reset links for your other accounts go to it, so whoever has your email can get into the rest.` },

{ id: "phishing", c: "BAIT", g: "Staying safe", n: "How to spot a scam message in ten seconds", s: "Scams change every week. The tricks behind them don't.", b: `
"Your parcel is on hold." "Your account will be closed today." "Hi, is this your photo?" The stories change, the machine behind them is always the same: **make you hurry, then make you tap**.
## The three questions
1. **Did I expect this?** A delivery message when you ordered nothing is already strange.
2. **Is it rushing me?** "Within 24 hours", "last warning", "act now". Hurry switches off thinking.
3. **What does it want?** A tap on a link, a code, a payment, or an app to install. Real companies rarely need any of those from a message.
## Read the link backwards
Look at the part just before the first single slash. In \`yourbank.com.login-check.xyz/home\` the real site is \`login-check.xyz\`. Everything in front of it is decoration that anybody can write.
## New tricks
- **Cloned voices**: a few seconds of audio is enough to copy how somebody sounds. If family calls from a new number and needs money, hang up and ring the number you already have
- **Friends' accounts**: a message from a real friend can come from whoever stole their account
- **QR codes**: a sticker over the real code sends you somewhere else. Look at the address before you go on
- **Apps from links**: on Android, a file ending in \`.apk\` sent in a chat can take over your phone
## If you already tapped
Don't panic and don't feel stupid, these are made by professionals. Change that password from another device, log out everywhere, and tell somebody at home. If bank details were involved, call the bank straight away on the number on the card. In Malaysia you can also call the National Scam Response Centre on **997**.
! Never go through the link. Open the app or type the address yourself. If the message was real, it will say the same thing there.
? Which site does \`yourshop.com.verify-me.net/login\` belong to? | \`verify-me.net\`. The part just before the first slash is what counts.` },

{ id: "wifi", c: "WI-FI", g: "Internet", n: "Why your Wi-Fi is slow, and how to fix it", s: "Wi-Fi is radio. Once you know that, everything makes sense.", b: `
Your router is a small radio station, and your phone is another one. They shout back and forth, taking turns. So most Wi-Fi trouble is one of three things: too far, too many walls, or too many voices.
## Two bands
- **2.4 GHz** goes further and through walls better, but it's slower and crowded. Bluetooth and microwave ovens use it too
- **5 GHz** is much faster but weaker through walls
- **6 GHz** is on newer routers and phones: fast and nearly empty, with a short reach
In the same room as the router, choose 5 GHz. Two rooms away, 2.4 GHz may be better.
## Wi-Fi or internet?
They aren't the same. Wi-Fi is the link from your phone to the router. The internet starts behind it. Stand next to the router and run a speed test. If it's fast there and slow in your room, the Wi-Fi is the problem. If it's slow there too, it's the line or the company.
> Phone > Wi-Fi > Router > Line > Internet
## Fixes, free ones first
1. Move the router up high, in the open and near the middle of the home. Not in a cupboard, not behind the TV
2. Switch it off for ten seconds and on again
3. Use a cable for anything that doesn't move, such as a PC or console. It helps games most
4. See who else is on it. One big download can fill the whole line
5. Only then think about a **mesh** system for a big house
## Speed and ping
**Mbps** is how much arrives per second and matters for video and downloads. **Ping** is how long one message takes there and back, and matters for games. A game needs very little speed but a low, steady ping. That's why faster internet often doesn't fix lag.
! 100 Mbps isn't 100 megabytes a second. Divide by 8: about 12 megabytes.
? Your video plays fine but your game lags. Speed or ping? | Ping. Video needs speed, games need messages that arrive quickly and steadily.` },

{ id: "ram-storage", c: "RAM", g: "Computers", n: "RAM, storage, processor: what each part does", s: "A desk, a cupboard and the person working.", b: `
Shops throw numbers at you: 8 GB, 512 GB, 8 cores. Think of somebody doing homework, and the numbers start to mean something.
- **Storage** is the cupboard. Everything you own is in there, even when the power is off
- **RAM** is the desk. Only what you're working on right now, close to hand
- **The processor (CPU)** is the person doing the work, one step after the other, billions a second
- **The graphics chip (GPU)** is a whole class doing thousands of easy sums at the same time. Perfect for pixels, and it turned out, for AI
> Storage > RAM > Processor > Screen
## Why RAM runs out
Open an app and it's copied from the cupboard to the desk. With a small desk, something has to go back when you open the next thing. That's why an app you left starts again from the beginning. RAM is wiped when the power goes, which is why you save your work.
## Why an SSD feels like a new computer
Old hard disks have a spinning plate and an arm that must move to each file. An **SSD** has no moving parts and finds things many times faster. Putting one in an old PC often helps more than a new processor.
## Reading a price tag
1. For school and browsing: 8 GB of RAM works, 16 GB lasts longer
2. For games: look at the GPU first
3. Storage: games and videos eat it. 512 GB is comfortable, 1 TB for a gaming PC
! A nearly full phone gets slow. Leave some space free, about a tenth.
? You turn the PC off without saving. Why is the work gone? | It was only in RAM, and RAM is wiped without power.` },

{ id: "encryption", c: "KEY", g: "Staying safe", n: "Encryption, without the maths", s: "How two strangers share a secret while everybody listens.", b: `
Your message to a friend passes through a dozen machines you don't own. Encryption makes that fine: they carry it, but all they see is noise.
## One key
The old way: both sides have the same key. It locks and unlocks. Fast and strong, with one problem. How do you give your friend the key without somebody copying it on the way?
## Two keys
The clever answer from the 1970s is a pair. Your **public key** is like an open padlock that you hand out to everybody. Anybody can snap it shut on a box. Only your **private key**, which never leaves your phone, opens it.
> Friend's open padlock > Lock the box > Send > Friend opens it
Computers use the slow padlock trick once, to agree on a fast shared key, and then use that one for the rest.
## The little lock in your browser
**https** means the connection is scrambled between you and the site. It doesn't mean the site is honest. A scam page can have the lock too. It only promises that nobody in between can read along.
## End to end
In many chats the company in the middle could read your messages. With **end-to-end encryption**, only the phones at each end have the keys. WhatsApp and Signal work like this. The company still sees some things around the message, such as who you wrote to and when.
## The weak point is never the maths
Nobody breaks the lock. They look over your shoulder, guess your PIN, or trick you into handing over a code.
! Set a screen lock with six digits or more. Without one, all the encryption in the world is just an unlocked phone.
? Does the lock symbol mean a website is safe to buy from? | No. It means nobody in between can read along. The site itself can still be a scam.` },

{ id: "algorithm-feed", c: "FEED", g: "Internet", n: "How apps decide what you see next", s: "The feed isn't reading your mind. It's counting.", b: `
Open any short video app and within an hour it seems to know you. It isn't magic, and it probably isn't your microphone. It is a guess, made fresh for every single video: **how likely is this person to keep watching?**
## What it counts
- How long you stayed, and whether you watched it again
- Likes, comments, shares and saves
- What you skipped in the first second
- What people with similar habits watched to the end
Watching counts more than liking. You can like cooking videos all day, but if you stop for car crashes, you'll get car crashes.
> Thousands of videos > Score each one > Show the best > Watch what you do > Again
## Why new videos get a chance
Every new video is shown to a small group first. If they stay, it goes to a bigger group, and so on. That's why somebody with no followers can still get a million views, and why the first two seconds of a video matter so much.
## What it isn't trying to do
It doesn't ask whether a video is true, or whether you'll feel good afterwards. It has one goal, and the business earns when you stay. Anger and shock keep people watching, so you see more of them than exist in real life.
## Taking the wheel
1. Hold a video and tap **Not interested**. It works better than scrolling past
2. Clear your watch history now and then, and the feed starts again
3. Follow people you chose, and use the Following tab
4. Put the app away from the first page of your phone
! The Home page in DREX has no algorithm. It shows what people posted, newest first.
? You never like football videos but you keep getting them. Why? | You probably stop and watch them. Watching time counts more than likes.` },

{ id: "how-apps-made", c: "</>", g: "Making things", n: "How an app gets made, from idea to phone", s: "Most of the work happens before and after the code.", b: `
People picture somebody typing green text very fast. Real work looks more like this: decide, draw, build a small piece, watch somebody use it, fix it, and repeat.
> Idea > Sketch > Small version > Test > Fix > Release
## Start with one sentence
Who is it for and what does it do for them? "An app that tells my family who is cooking tonight" is a better start than "a social super app". If you can't say it in a sentence, you can't build it yet.
## The three layers
- **Frontend**: what you see and tap. For websites that's HTML, CSS and JavaScript
- **Backend**: the part on a server, which checks logins and decides who may do what
- **Database**: where everything is kept, in tables, like a very strict spreadsheet
Many useful things need no backend at all. A calculator, a timer or most games run completely on the phone.
## The smallest version that works
Professionals build the smallest thing somebody can really use, then listen. You learn more from one friend being confused for two minutes than from a month of planning.
## Bugs are normal
Finding one goes like this: make it happen again, make it smaller, guess, check the guess. Reading the error message slowly solves more than people think.
## Keeping every version
Programmers save their work with **Git**. Each save, called a commit, has a note saying what changed, and you can go back to any of them. DREX is kept like that, and every update you get is one or more commits.
## Where to start
Open a text file, name it \`index.html\`, write \`<h1>Hello</h1>\` and open it in a browser. That's a web page. Change one thing at a time from there.
! You can start on your phone: DREX Code, in the Games app, has 15 small games whose code you can change.
? Which layer decides whether your password is right? | The backend, together with the database. The frontend only shows the box.` },

{ id: "binary", c: "0101", g: "Computers", n: "Why computers only count to one", s: "Binary, bytes and how a photo becomes numbers.", b: `
A computer chip is billions of tiny switches. A switch is on or off, nothing else. So everything in your phone, from songs to selfies, has to be written with two signs: **1 and 0**.
## Counting with two signs
In normal numbers each place is worth ten times more: 1, 10, 100. In binary each place is worth double: 1, 2, 4, 8, 16.
So \`1011\` is 8 + 0 + 2 + 1 = **11**. One switch is a **bit**. Eight bits are a **byte**, which can hold 256 different values, from 0 to 255.
## Letters
Everybody agreed on a list. Capital A is 65, B is 66, and so on. In binary, A is \`01000001\`. Emoji have numbers in the same big list, called **Unicode**. That's why a heart sent from an iPhone also arrives on an Android phone.
## Photos
A photo is a grid of dots, or **pixels**. Each dot has three numbers from 0 to 255: how much red, green and blue. 255, 0, 0 is pure red. A 12-megapixel photo is 12 million dots, three bytes each, so about 36 megabytes.
> Dot > Red, green, blue > Three bytes > Millions of dots > Photo
Your file is much smaller, because **compression** drops detail that you'd hardly notice. JPEG does that. PNG keeps every dot exactly and suits screenshots better.
## Sound
A microphone measures the air pressure tens of thousands of times a second. CDs use 44,100 measurements a second. Play the numbers back in order and you get the song.
## Hex, the short way
Eight signs per byte is a lot to write, so programmers use sixteen signs, 0 to 9 and then A to F. A byte is then two signs. \`#FF0000\` is that same pure red.
! Count on one hand in binary: with five fingers as bits you get to 31.
? What is binary 110 in normal numbers? | 4 + 2 + 0 = 6.` },

{ id: "cloud", c: "CLOUD", g: "Internet", n: "The cloud is somebody else's computer", s: "Where your photos really are, and when that goes wrong.", b: `
Nothing floats. When a file is "in the cloud" it's on a hard disk in a **data centre**: a building full of computers, with giant air conditioning, spare power and guards at the door.
> Your phone > Internet > Data centre > Copies in other places
## What you get
- Your things on every device
- Copies in several places, so one broken disk loses nothing
- Computers you can rent by the minute. A small app can use the same machines as a giant company
## What you give up
- Without internet you may not get at your files
- If you lose the account, you lose what's in it
- You trust the company with your things and its rules
## Sync isn't backup
This catches many people. **Sync** makes every device the same. Delete a photo on your phone and it's deleted everywhere, neatly synced. A **backup** is a separate copy that doesn't follow along.
The rule professionals use is **3-2-1**: three copies, on two kinds of storage, one of them somewhere else. For you that could be your phone, the cloud, and an old disk in a drawer.
## Your own cloud
You can run one at home on a small computer with disks, called a **NAS**. Your files stay in your house. You also become the person who has to fix it.
! Look for the "recently deleted" folder before you panic. Most photo apps keep things for about 30 days.
? You delete a photo on your phone and it's gone from your tablet too. Was that a backup? | No, it was sync. A backup would still have the photo.` },

{ id: "qr", c: "QR", g: "Computers", n: "How a QR code survives a coffee stain", s: "Up to a third of it can be missing. Here's the trick.", b: `
A QR code is text, drawn as squares. Dark is 1, light is 0. The clever parts are how the camera finds it and why it still works when it's dirty.
## Finding it
The three big squares in the corners say "code here, and this way up". No matter how you turn your phone, it works out the rest from them. A smaller square near the fourth corner helps when the code is bent or seen from the side.
> Find corners > Straighten > Read squares > Repair > Text
## Repairing it
Along with your text, the code carries extra squares, calculated from the text. If some are missing, the reader works backwards from the rest, like a sudoku. There are four levels, and the strongest can repair about **30%** of the damage. That's how companies can put a logo in the middle: the logo is damage, and the code repairs itself.
## The mask
Big plain areas confuse cameras. So the maker tries eight patterns over the squares and keeps the one that mixes dark and light best. The reader is told which one was used and takes it off again.
## Is it safe to scan?
The code can't do anything by itself. It's only text, usually a web address. The risk is where it sends you.
- Look at the address on the screen before you open it
- On parking machines and tables, feel whether a sticker has been put over the real code
- Never enter a password on a page you reached from a stranger's code
! Try it: scan a code in Code City or Barcode Beasts, in the Games app, then cover a corner of it with your thumb and scan again.
? Why does a QR code with a logo in the middle still work? | The extra squares let the reader work out the part that the logo covers.` }
];
