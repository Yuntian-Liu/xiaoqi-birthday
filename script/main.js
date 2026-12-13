let started = false;

const fetchData = () => {
  return fetch("customize.json")
    .then(response => {
      if (!response.ok) throw new Error("无法读取祝福内容");
      return response.json();
    })
    .then(data => {
      const dataArr = Object.keys(data);
      dataArr.forEach(customData => {
        if (data[customData] !== "") {
          if (customData === "imagePath") {
            document
              .querySelector(`[data-node-name*="${customData}"]`)
              .setAttribute("src", data[customData]);
          } else {
            document.querySelector(`[data-node-name*="${customData}"]`).innerText = data[customData];
          }
        }
      });
      animationTimeline();
    })
    .catch(error => {
      const intro = document.getElementById("intro");
      intro.classList.remove("intro-hidden");
      intro.querySelector("small").textContent = `${error.message}，请刷新后重试。`;
      document.getElementById("startExperience").disabled = false;
      started = false;
    });
};

const startExperience = () => {
  if (started) return;
  started = true;
  document.getElementById("startExperience").disabled = true;
  document.getElementById("intro").classList.add("intro-hidden");

  const audio = document.getElementById("birthdayMusic");
  const musicToggle = document.getElementById("musicToggle");
  musicToggle.hidden = false;
  audio.volume = 0.45;
  audio.load();
  audio.play().catch(() => {
    musicToggle.textContent = "开启音乐";
  });
  fetchData();
};

// Animation Timeline
const animationTimeline = () => {
  // Spit chars that needs to be animated individually
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  const wrapCharacters = element => {
    const fragment = document.createDocumentFragment();
    Array.from(element.textContent).forEach(character => {
      const span = document.createElement("span");
      span.textContent = character;
      fragment.appendChild(span);
    });
    element.replaceChildren(fragment);
  };

  wrapCharacters(textBoxChars);
  wrapCharacters(hbd);

  const ideaTextTrans = {
    opacity: 0,
    y: -20,
    rotationX: 5,
    skewX: "15deg"
  };

  const ideaTextTransLeave = {
    opacity: 0,
    y: 20,
    rotationY: 5,
    skewX: "-15deg"
  };

  const confettiContainer = document.querySelector(".confetti");
  const confettiColors = ["#ff69b4", "#ffd166", "#7bdff2", "#b8f2c7", "#c8a2f0", "#ff9f80"];
  const confettiPieces = [];
  for (let i = 0; i < 36; i += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    const direction = i % 2 === 0 ? 1 : -1;
    piece.style.backgroundColor = confettiColors[i % confettiColors.length];
    piece.style.setProperty("--left", `${(i * 97) / 35}vw`);
    piece.style.setProperty("--dx", `${direction * (5 + (i % 6) * 2)}vw`);
    piece.style.setProperty("--dy", `${-(55 + (i % 5) * 6)}vh`);
    piece.style.setProperty("--turn", `${direction * (240 + (i % 4) * 120)}deg`);
    piece.style.setProperty("--delay", `${(i % 6) * 0.06}s`);
    confettiContainer.appendChild(piece);
    confettiPieces.push(piece);
  }

  const tl = new TimelineMax();
  const nextButton = document.getElementById("nextAnimation");
  nextButton.hidden = false;
  nextButton.onclick = () => {
    const now = tl.time();
    const nextTime = tl.getChildren(false, true, true)
      .map(child => child.startTime())
      .filter(time => time > now + 0.05)
      .sort((a, b) => a - b)[0];
    if (nextTime === undefined) {
      nextButton.hidden = true;
      tl.progress(1);
      return;
    }
    confettiContainer.classList.toggle("active", nextTime >= tl.getLabelTime("party"));
    tl.seek(nextTime);
  };

  tl
    .to(".container", 0.1, {
      visibility: "visible"
    })
    .from(".one", 0.7, {
      opacity: 0,
      y: 10
    })
    .from(".two", 0.4, {
      opacity: 0,
      y: 10
    })
    .to(
      ".one",
      0.7,
      {
        opacity: 0,
        y: 10
      },
      "+=2.5"
    )
    .to(
      ".two",
      0.7,
      {
        opacity: 0,
        y: 10
      },
      "-=1"
    )
    .from(".three", 0.7, {
      opacity: 0,
      y: 10
      // scale: 0.7
    })
    .to(
      ".three",
      0.7,
      {
        opacity: 0,
        y: 10
      },
      "+=2"
    )
    .from(".four", 0.7, {
      scale: 0.2,
      opacity: 0
    })
    .from(".fake-btn", 0.3, {
      scale: 0.2,
      opacity: 0
    })
    .staggerTo(
      ".hbd-chatbox span",
      0.5,
      {
        visibility: "visible"
      },
      0.05
    )
    .to(".fake-btn", 0.1, {
      backgroundColor: "rgb(127, 206, 248)"
    })
    .to(
      ".four",
      0.5,
      {
        scale: 0.2,
        opacity: 0,
        y: -150
      },
      "+=0.7"
    )
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
      scale: 1.2,
      x: 10,
      backgroundColor: "rgb(21, 161, 237)",
      color: "#fff"
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=1.5")
    .from(
      ".idea-5",
      0.7,
      {
        rotationX: 15,
        rotationZ: -10,
        skewY: "-5deg",
        y: 50,
        z: 10,
        opacity: 0
      },
      "+=0.5"
    )
    .to(
      ".idea-5 .smiley",
      0.7,
      {
        rotation: 90,
        x: 8
      },
      "+=0.4"
    )
    .to(
      ".idea-5",
      0.7,
      {
        scale: 0.2,
        opacity: 0
      },
      "+=2"
    )
    .staggerFrom(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: 15,
        ease: Expo.easeOut
      },
      0.2
    )
    .staggerTo(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: -15,
        ease: Expo.easeOut
      },
      0.2,
      "+=1"
    )
    .staggerFromTo(
      ".baloons img",
      2.5,
      {
        opacity: 0.9,
        y: 1400
      },
      {
        opacity: 1,
        y: -1000
      },
      0.2
    )
    .fromTo(
      ".six",
      0.01,
      { visibility: "visible", opacity: 1, zIndex: 1 },
      { opacity: 1 }
    )
    .from(
      ".photo-frame",
      0.5,
      {
        scale: 3.5,
        opacity: 0,
        x: 25,
        y: -25,
        rotationZ: -45
      },
      "-=2"
    )
    .staggerFrom(
      ".wish-hbd span",
      0.7,
      {
        opacity: 0,
        y: -50,
        // scale: 0.3,
        rotation: 150,
        skewX: "30deg",
        ease: Elastic.easeOut.config(1, 0.5)
      },
      0.1
    )
    .staggerFromTo(
      ".wish-hbd span",
      0.7,
      {
        scale: 1.4,
        rotationY: 150
      },
      {
        scale: 1,
        rotationY: 0,
        color: "#ff69b4",
        ease: Expo.easeOut
      },
      0.1,
      "party"
    )
    .from(
      ".wish h5",
      0.5,
      {
        opacity: 0,
        y: 10,
        skewX: "-15deg"
      },
      "party"
    )
    .call(() => {
      confettiContainer.classList.add("active");
    }, null, "party")
    .staggerTo(
      ".eight svg",
      1.5,
      {
        visibility: "visible",
        opacity: 0,
        scale: 80,
        repeat: 3,
        repeatDelay: 1.4
      },
      0.3
    )
    .to(".six", 0.5, {
      opacity: 0,
      y: 30,
      zIndex: "-1",
      visibility: "hidden"
    })
    .fromTo(
      ".outro-age",
      0.8,
      { visibility: "visible", opacity: 0, y: 20 },
      { opacity: 1, y: 0 }
    )
    .to(".outro-age", 0.6, { opacity: 0, y: -20 }, "+=4")
    .fromTo(
      ".outro-study",
      0.8,
      { visibility: "visible", opacity: 0, y: 20 },
      { opacity: 1, y: 0 },
      "+=0.2"
    )
    .to(".outro-study", 0.6, { opacity: 0, y: -20 }, "+=8")
    .fromTo(
      ".outro-signoff",
      0.8,
      { visibility: "visible", opacity: 0, y: 20 },
      { opacity: 1, y: 0 },
      "+=0.2"
    )
    .from("#replay", 0.5, { opacity: 0, y: 10 }, "+=1");

  // tl.seek("currentStep");
  tl.timeScale(0.85);

  // Restart Animation on click
  const replyBtn = document.getElementById("replay");
  replyBtn.addEventListener("click", () => {
    confettiContainer.classList.remove("active");
    nextButton.hidden = false;
    tl.restart();
  });
};

document.getElementById("startExperience").addEventListener("click", startExperience);

const audio = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");
const updateMusicButton = () => {
  musicToggle.textContent = audio.paused ? "开启音乐" : "音乐开";
  musicToggle.setAttribute("aria-label", audio.paused ? "播放音乐" : "暂停音乐");
};
audio.addEventListener("play", updateMusicButton);
audio.addEventListener("pause", updateMusicButton);
audio.addEventListener("canplay", updateMusicButton);
audio.addEventListener("waiting", () => {
  musicToggle.textContent = "缓冲中…";
});
audio.addEventListener("error", () => {
  musicToggle.textContent = "音乐加载失败";
});
musicToggle.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
});