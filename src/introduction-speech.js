const introduction =
  "I am SomiReddy Chandra Shekhar Reddy, a Computer Science undergraduate aspiring to become a full-stack and cloud developer. I enjoy building web applications and exploring cloud computing and data analytics with Python, SQL, React, and AWS. My projects include a Firebase-based Cloud Storage System and a healthcare analytics platform with more than 17,000 transactions. During my Web Developer internship at Ediglobe, I worked with AWS S3, IAM, CloudWatch, REST APIs, and database query optimization. Thanks for visiting—please explore my work and get in touch.";

export function canPlayIntroduction() {
  return typeof window !== "undefined"
    && "speechSynthesis" in window
    && "SpeechSynthesisUtterance" in window;
}

export function playIntroduction() {
  if (!canPlayIntroduction()) return;

  const speech = new SpeechSynthesisUtterance(introduction);
  speech.lang = "en-IN";
  speech.rate = 0.94;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}
