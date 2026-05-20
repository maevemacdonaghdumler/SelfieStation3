let video;
//screen first ever 
let youhadImage;

//screen two
let settingsiconImage;
let flashiconImage;
let xiconImage;
let bommerangiconImage;
let gridiconImage;
let downarrowiconImage;
let instagrambottonbarImage;



let IsntExperienceImage;
let screenthree_untexturedImage;
let bottombarImage;
let bottom2transImage;
let boatspfpImage;
let instagramheartImage;

//pfps
let oneImage;
let twoImage;
let threeImage;
let fourImage;
let fiveImage;
let sixImage;
let sevenImage;

//screen last 
let feelposter2Image;


let capturedImage;
let state = "start";; // screen 01: webcam, 02: positivity comment screen , 03: explanation and statistics , 04: mean. horrible commens screen, 05:final statisics,effects and outcome of the installtion

// Button nagivations
let captureButton, nextButton, retakeButton, restartButton;

// screen two positivity comments
let niceComments = [
  {user: "smilesbysarah", text: "Amazing photo! 😍"},
  {user: "pedro.88", text: "Looking great!"},
  {user: "marie_johnson05", text: "Awesome shot!"}
];

//screen four negative comments
let meanComments = [
  {user: "secretaccount", text: "Hmm… not your best 😅"},
  {user: "alex.levy54", text: "Really?"},
  {user: "troll99", text: "Try again next time!"}
];
function preload() {
  
  //preload images for design graphics 
  // very first screen introudction
  youhadImage = loadImage("youhad.png");
  //SCREEN ONE
    //settings icon  
    settingsiconImage = loadImage("settingsicon.png");
  
  //flash icon  
  flashiconImage = loadImage("flashicon.png");
  
  //x icon  
  xiconImage = loadImage("xicon.png");
  
   //bommerang icon  
  bommerangiconImage = loadImage("bommerangicon.png");
  
  
   //layout icon  
 gridiconImage = loadImage("gridicon.png");
  
  
     //downarrow icon  
  downarrowiconImage = loadImage("downarrowicon.png");
  
  //bottom bar instagram icon  
  instagrambottonbarImage = loadImage("instagrambottonbar.png");
  
  //SCREEN TWO

  //bottom runner transparent version
  bottom2transImage = loadImage("bottom2trans.png")
  
  //bottom runner
  bottombarImage = loadImage("bottombar.jpg");
  
  //boats pfp/ logo
  boatspfpImage = loadImage("boatspfp.png");
  
  //Instagram heart icon
  instagramheartImage = loadImage("instagramheart.png");
  
 
  //Screen THREE
  // this isnt everyones experience image
   IsntExperienceImage = loadImage("IsntExperience.png");
  
  // this isnt everyones experience image
   IsntExperienceImage = loadImage("screenthree_untextured.png");


  //instagram heart 
    instagramheartImage = loadImage("instagramheart.png");
  
  //all profile picures
  oneImage = loadImage("one.png");
  twoImage = loadImage("two.png");
 threeImage = loadImage("three.png");
      fourImage = loadImage("four.png");
  fiveImage = loadImage("five.png");
sixImage = loadImage("six.png");
sevenImage = loadImage("seven.png");
  
  
  // hwo tat feel one 
  
  feelposterImage = loadImage("feelposter2.png");
  
}
function setup() {
  createCanvas(540, 700);

  // live video web  setup
  video = createCapture(VIDEO);
  video.size(540, 700);
  video.hide();
  
 //BUTTONS

  // Screen 1: Take Photo/Selfie BUTTON
  
  //TEXT: what the button says 
  captureButton = createButton("Take Selfie");
  
  // POSITION: where 'take selfie' is positioned on the screen 
  captureButton.position(10, height + 10);
  
  // ACTION: action that allows photo to be takesn on screen one
  captureButton.mousePressed(takePhoto);
  
  //screen 2 : positivity cimmets 
  
 //TEXT: what the button says 
  nextButton = createButton("Next");
  
  // POSITION: where 'next' is positioned on the screen
  nextButton.position(10, height + 10);
  
   // ACTION: action that lets the user navigate to the next screen
  nextButton.mousePressed(nextScreen);
  nextButton.hide();

  
  // this allows the installation to run again
 retakeButton = createButton("Retake");
  
 
  //retakeButton.position(110, height + 10);
    //retakeButton.mousePressed(retakePhoto);
  //retakeButton.hide();
  
  //FINAL SCREEN, restart

 //TEXT: what the button says 
  restartButton = createButton("Restart");
  
    // POSITION: where 'next' is positioned on the screen
  
  restartButton.position(10, height + 10);
  
    // ACTION: what action is done, for this button to work
  restartButton.mousePressed(restart);
  restartButton.hide();
}



function draw() {
  background(240);
  
  //to let me see co-ordinates, to position elements correctly 
  print(mouseX, mouseY); 
  
  //everything inside the screen no. to the closed '}', stays only to that screen.
  
  //screen one draw here 
    // START SCREEN (NEW)
  if (state === "start") {

    background(0);
//image, intorudcting the instalaltion
    image(youhadImage, 0,0, 540,700);
    
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(28);
    text(" ", width/2, height/2);

    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
  }
  if (state === "live") {
    // Show live webcam
    image(video, 0, 0, width, height);
    captureButton.show();
    nextButton.hide();
    retakeButton.hide();
    restartButton.hide();
    
    //SCREEN ONE DRAW 
    // Main comments background
fill(38, 34, 36);
rect(0, 550, 550, 450);

// Header divider
stroke(90, 90, 90);
line(0, 620, 550, 620);
    
    //settings icon
       image(settingsiconImage, 30,32, 35, 35);
    
    //flash icon
       image(flashiconImage, 260,32, 35, 35);
    
    //x icon
       image(xiconImage, 470,32, 35, 35);
    
    // left side grpahics
    // aa 'create'
    fill('white');
 textSize(20);
 text("Aa", 30,240); 
        //bommerang icon
       image(bommerangiconImage, 26,260, 35, 35);

     //grid icon
       image(gridiconImage, 19,310, 55, 35);
    
     //downarrow icon
       image(downarrowiconImage, 16,350, 55, 35);
    
      //bottom instagram bar icon
       image(instagrambottonbarImage, 0,621, 550, 90);

    //photobutton
    stroke('rgb(78,74,74)')
       ellipse( 281, 580, 55, 55 )
    ellipse( 281, 580, 45, 45 )
  } 
  
  //screen two
  else if (state === "nice") {
    drawSocialMediaScreen(capturedImage, niceComments);
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
    
   // SCREEN TWO INSTAGRAM COMMENT SECTION 
    
    
    //bottom comment background
    fill('#0e0f10')
    rect(0,298, 600,400)
    
    //bottom bar 
    // image(bottombarImage,  0,610, 550, 90);
    
    //bottom bar  transparent version
     //image(bottom2transImage,  0,600, 550, 90);
    
    //boats pfp bottom bar runner
    //image(boatspfpImage, 33.5,26.5, 80,80);
    
    
    //top profile name rectabgle
       fill('#0e0f10')
    rect(0,0, 600,50)
    
  
  // pfp at top lef thand side
    
      imageMode(CENTER);
image(boatspfpImage, 37.5, 25, 65, 65);
imageMode(CORNER);
    
    fill('white');
 textSize(20);
 text("BasedOnATrueStory", 68,11);
     fill('white');
 textSize(11);
 text("Dundalk,Ireland", 68,32);
    
    //TEXT 
     fill('white');
 textSize(20);
 text("Comments", 218,318);
    
    textSize(12);
  text("For You", 24,366)
    
    //downarrow icon
       image(downarrowiconImage, 67,364, 25, 20);
    
    // above , then below, comments line
    fill('white');
    rect(243,307, 50, 2)
    fill('rgb(173,167,167)')
    rect(0,346, 600,2)
    
    
    //filter bubble// menu right hand side
    fill('white');
    ellipse( 494, 329, 4,4);
     ellipse( 502, 329, 4,4);
     ellipse( 510, 329, 4,4);
    
    //profiles one
     fill('white')
 image(oneImage, 10, 383, 70, 70);
    
    fill('white');
 textSize(12);
 text("ethan_02", 67, 403);
    textSize (8)
    text("8h",147,405);
  
    textSize(15)
    text("You look gorgeous today",67, 419)
    
    //instagramheart icon 
       image(instagramheartImage, 500,413, 25, 20);
    
    textSize(10)
    text("Reply",69, 440);
    text("Hide",109 , 440)
    text("30",507,430);
    
    // profile tw o 
    
    image(fourImage, 10, 514, 70, 70);
    fill('white');
 textSize(12);
 text("sidbakes10", 67, 533);
    
    textSize (8)
    text("7h",132,535);
    
    textSize(15)
    text("I wish I looked like you!!",67, 549)
    
     //instagramheart icon 
       image(instagramheartImage, 500,550, 25, 20);
    
    textSize(10)
    text("Reply",69, 570);
    text("Hide",109 , 570)
  text("17",507, 568)
    //profile two
    
    image(threeImage, 7, 451, 76, 76);
     textSize(12);
 text("alexie.303", 67, 473);
    
    textSize(15)
    text("That is so your color!!",67, 489)
     //instagramheart icon 
       image(instagramheartImage, 500,484, 25, 20);
    
    textSize (8)
    text("8h",127,476);
    

    
     textSize(10)
    text("Reply",69, 510);
    text("Hide",109 , 510)
    text("12",507, 500)
    
 // Botoom bar for instagram add a comment, and emoji reaction replies
    
    
// bottom bar background
noStroke();
fill('#1f1f1f');
rect(0, 620, 540, 80);

// top divider line
stroke(60);
line(0, 620, 540, 620);
noStroke();


//profile pictute bottom left hand side 
image(boatspfpImage,-1, 637, 67, 67);

//EMOJIS 
textSize(18);
fill(255);

let emojis = ["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"];

let startX = 70;
let endX = 455;

let usableW = endX - startX;
let step = usableW / (emojis.length - 1);

// LOWERED (this is the fix)
let emojiY = 632;

for (let i = 0; i < emojis.length; i++) {
  let x = startX + step * i;
  text(emojis[i], x, emojiY);
}


// add a comment rectangle 
fill('#2c2c2c');
rect(55, 655, 450, 35, 20);

// add a comment text 
fill(180);
textSize(12);
text("Add a comment...", 75, 667);

// GIF text 
fill(255);
textSize(12);
text("GIF", 470, 667);
    
  } 
  
  
  //screen three
  else if (state === "twist") {
    drawTwistScreen(); 
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
     
  }
  //screen four 
  else if (state === "mean") {
    drawSocialMediaScreen(capturedImage, meanComments);
    captureButton.hide();
    nextButton.show();
    retakeButton.hide();
    restartButton.hide();
    //DRAW SCREEN FOUR HERE 
    
    // MEAN COMMENTS
    
    //bottom comment background
    fill('#0e0f10')
    rect(0,298, 600,400)
    
    //bottom bar 
    // image(bottombarImage,  0,610, 550, 90);
    
    //bottom bar  transparent version
     //image(bottom2transImage,  0,600, 550, 90);
    
    //boats pfp bottom bar runner
    //image(boatspfpImage, 33.5,26.5, 80,80);
    
    
    //top profile name rectabgle
       fill('#0e0f10')
    rect(0,0, 600,50)
    
  
  // pfp at top lef thand side
    
      imageMode(CENTER);
image(boatspfpImage, 37.5, 25, 65, 65);
imageMode(CORNER);
    
    fill('white');
 textSize(20);
 text("BasedOnATrueStory", 68,11);
     fill('white');
 textSize(11);
 text("Dundalk,Ireland", 68,32);
    
    //TEXT 
     fill('white');
 textSize(20);
 text("Comments", 218,318);
    
    textSize(12);
  text("For You", 24,366)
    
    //downarrow icon
       image(downarrowiconImage, 67,364, 25, 20);
    
    // above , then below, comments line
    fill('white');
    rect(243,307, 50, 2)
    fill('rgb(173,167,167)')
    rect(0,346, 600,2)
    
    
    //filter bubble// menu right hand side
    fill('white');
    ellipse( 494, 329, 4,4);
     ellipse( 502, 329, 4,4);
     ellipse( 510, 329, 4,4);
    
    //profiles one
     fill('white')
 image(fiveImage, 10, 383, 70, 70);
    
    fill('white');
 textSize(12);
 text("clemin_time", 67, 403);
    textSize (8)
    text("8h",147,405);
  
    textSize(15)
    text("this is embarrasing and ridiculous.... ",67, 419)
    
    //instagramheart icon 
       image(instagramheartImage, 500,413, 25, 20);
    
    textSize(10)
    text("Reply",69, 440);
    text("Hide",109 , 440)
    text("30",507,430);
    
    // profile tw o 
    
    image(sixImage, 10, 514, 70, 70);
    fill('white');
 textSize(12);
 text("king100", 67, 533);
    
    textSize (8)
    text("7h",132,535);
    
    textSize(15)
    text("delete this you freak",67, 549)
    
     //instagramheart icon 
       image(instagramheartImage, 500,550, 25, 20);
    
    textSize(10)
    text("Reply",69, 570);
    text("Hide",109 , 570)
  text("17",507, 568)
    //profile two
    
    image(sevenImage, 7, 451, 76, 76);
     textSize(12);
 text("lola73939", 67, 473);
    
    textSize(15)
    text("gross disgusting",67, 489)
     //instagramheart icon 
       image(instagramheartImage, 500,484, 25, 20);
    
    textSize (8)
    text("8h",127,476);
     textSize(10)
    text("Reply",69, 510);
    text("Hide",109 , 510)
    text("12",507, 500)
    
 // Botoom bar for instagram add a comment, and emoji reaction replies
    
    
// bottom bar background
noStroke();
fill('#1f1f1f');
rect(0, 620, 540, 80);

// top divider line
stroke(60);
line(0, 620, 540, 620);
noStroke();


//profile pictute bottom left hand side 
image(boatspfpImage,-1, 637, 67, 67);

//EMOJIS for the add comment section
textSize(18);
fill(255);

let emojis = ["❤️", "🙌", "🔥", "👏", "😢", "😍", "😮", "😂"];

let startX = 70;
let endX = 455;

let usableW = endX - startX;
let step = usableW / (emojis.length - 1);
let emojiY = 632;

for (let i = 0; i < emojis.length; i++) {
  let x = startX + step * i;
  text(emojis[i], x, emojiY);
}


// add a comment rectangle 
fill('#2c2c2c');
rect(55, 655, 450, 35, 20);

// add a comment text 
fill(180);
textSize(12);
text("Add a comment...", 75, 667);

// GIF text 
fill(255);
textSize(12);
text("GIF", 470, 667);
    
    
  } 
  //screen five 
  else if (state === "final") {
    background(0);
    fill(255);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("How did that feel?", width / 2, height / 2);
    
    image(feelposterImage,0,0, 540, 700);
    
    
    
    
    captureButton.hide();
    nextButton.hide();
    retakeButton.hide();
    restartButton.show();
  }
}

// Capture photo
function takePhoto() {
  capturedImage = video.get();
  state = "nice";
}
function nextScreen() {
  if (state === "start") state = "live";
  else if (state === "nice") state = "twist";
  else if (state === "twist") state = "mean";
  else if (state === "mean") state = "final";
}


// Retake photo
function retakePhoto() {
  state = "live";
}

// Restart experience
function restart() {
  state = "start";
}

// Draw social media comment-style screen
function drawSocialMediaScreen(photo, comments) {
  background(250);

  // Calculate photo aspect ratio
  let aspect = photo.width / photo.height;
  let photoHeight = 300;
  let photoWidth = photoHeight * aspect;

  // Draw photo centered
  image(photo, (width - photoWidth)/2, 0, photoWidth, photoHeight);

  // Comments section background
  fill(255);
  rect(0, 300, width, height - 300);

  // Draw comments
  textSize(16);
  fill(0);
  let y = 320;
  for (let c of comments) {
    // Profile circle
    fill(100, 150, 240);
    ellipse(20, y + 10, 20, 20);

    // Username
    fill(0);
    textAlign(LEFT, TOP);
    textStyle(BOLD);
    text(c.user, 50, y);

    // Comment text
    textStyle(NORMAL);
    text(c.text, 50, y + 20);

    y += 50;
  }
}

// Draw twist screen// SCREEN THREE 
function drawTwistScreen() {
  background(' #182e35');
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  //This isn’t everyone’s experience.png
   
   //x icon
       image(IsntExperienceImage, 0,0,540,700);
  
  
    
 // text("Imagine this isn't always the case...", width / 2, height / 2);
}

// the button can also act as spacebar or right arrow now too.
function keyPressed() {
  if (
    key === ' ' ||
    keyCode === RIGHT_ARROW ||
    keyCode === ENTER ||
    keyCode === RETURN
  ) {

    // START SCREEN → go to live camera
    if (state === "start") {
      nextScreen(); // start → live
    }

    // Live screen → take photo
    else if (state === "live") {
      takePhoto();
    }

    // Other screens → advance
    else if (
      state === "nice" ||
      state === "twist" ||
      state === "mean"
    ) {
      nextScreen();
    }

    // Final → restart
    else if (state === "final") {
      restart();
    }

    return false;
  }
}

