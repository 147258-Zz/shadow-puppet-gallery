const quizData = [
  {
    question: "皮影戏表演时，影人通常位于什么位置？",
    options: ["灯光与幕布之间", "观众席后方", "舞台正前方"],
    answer: 0,
    explain: "影人被操纵在灯光与幕布之间，观众看到的是投射到幕布上的影像。"
  },
  {
    question: "中国皮影戏在 2011 年被列入哪一类 UNESCO 名录？",
    options: ["世界自然遗产名录", "人类非物质文化遗产代表作名录", "世界记忆名录"],
    answer: 1,
    explain: "中国皮影戏于 2011 年列入人类非物质文化遗产代表作名录。"
  },
  {
    question: "下列哪一项最能体现皮影戏的综合性？",
    options: ["只展示静态雕刻", "融合造型、唱腔、音乐与故事表演", "只依靠现代投影仪播放视频"],
    answer: 1,
    explain: "皮影戏是综合性民间戏剧，包含造型、操纵、唱念、音乐和叙事。"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initNavState();
  initReveal();
  initGalleryModal();
  initQuiz();
  initStageLight();
  initFormValidation();
});

function initNavState() {
  const nav = document.querySelector(".site-nav");
  const update = () => {
    nav.classList.toggle("nav-scrolled", window.scrollY > 24);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

function initGalleryModal() {
  const modalElement = document.getElementById("galleryModal");
  const modalTitle = document.getElementById("galleryModalTitle");
  const modalImage = document.getElementById("galleryModalImage");
  const galleryButtons = document.querySelectorAll("[data-gallery-image]");
  let lastTrigger = null;

  if (!modalElement || !window.bootstrap) return;

  const modal = new bootstrap.Modal(modalElement);

  galleryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastTrigger = button;
      modalTitle.textContent = button.dataset.galleryTitle;
      modalImage.src = button.dataset.galleryImage;
      modalImage.alt = button.dataset.galleryTitle;
      modal.show();
    });
  });

  modalElement.addEventListener("hide.bs.modal", () => {
    if (modalElement.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  });

  modalElement.addEventListener("hidden.bs.modal", () => {
    lastTrigger?.focus();
  });
}

function initQuiz() {
  const question = document.getElementById("quizQuestion");
  const options = document.getElementById("quizOptions");
  const feedback = document.getElementById("quizFeedback");
  const progress = document.getElementById("quizProgress");
  const startButton = document.getElementById("quizStart");

  let index = 0;
  let score = 0;
  let active = false;

  const renderQuestion = () => {
    const item = quizData[index];
    question.textContent = item.question;
    feedback.textContent = `第 ${index + 1} / ${quizData.length} 题`;
    options.innerHTML = "";

    item.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => chooseAnswer(button, optionIndex));
      options.appendChild(button);
    });

    progress.style.width = `${(index / quizData.length) * 100}%`;
  };

  const chooseAnswer = (button, selected) => {
    if (!active) return;

    const item = quizData[index];
    const buttons = options.querySelectorAll(".quiz-option");
    buttons.forEach((optionButton) => {
      optionButton.disabled = true;
    });

    if (selected === item.answer) {
      score += 1;
      button.classList.add("is-correct");
      feedback.textContent = `回答正确：${item.explain}`;
    } else {
      button.classList.add("is-wrong");
      buttons[item.answer].classList.add("is-correct");
      feedback.textContent = `还差一点：${item.explain}`;
    }

    index += 1;
    progress.style.width = `${(index / quizData.length) * 100}%`;

    window.setTimeout(() => {
      if (index >= quizData.length) {
        active = false;
        question.textContent = `答题完成：你答对了 ${score} / ${quizData.length} 题。`;
        options.innerHTML = "";
        feedback.textContent = score === quizData.length ? "太稳了，你已经掌握皮影戏入门知识。" : "可以回到非遗档案和工艺科普再复习一遍。";
        startButton.textContent = "重新答题";
      } else {
        renderQuestion();
      }
    }, 1200);
  };

  startButton.addEventListener("click", () => {
    index = 0;
    score = 0;
    active = true;
    startButton.textContent = "答题中";
    renderQuestion();
  });
}

function initStageLight() {
  const button = document.getElementById("stageLight");

  button.addEventListener("click", () => {
    document.body.classList.toggle("stage-on");
    button.textContent = document.body.classList.contains("stage-on") ? "收起灯光" : "点亮舞台";
  });
}

function initFormValidation() {
  const form = document.getElementById("messageForm");
  const toastElement = document.getElementById("messageToast");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    form.classList.remove("was-validated");
    form.reset();

    if (window.bootstrap && toastElement) {
      bootstrap.Toast.getOrCreateInstance(toastElement).show();
    }
  });
}
