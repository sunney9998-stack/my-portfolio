// 04 공룡 도감 — 분류 탭을 누르면 그 분류의 카드만 보여 준다
const tabs = document.querySelectorAll('.dino-tabs .tab');
const dinoCards = document.querySelectorAll('.dino-card');

tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    const filter = tab.dataset.filter;

    tabs.forEach(function (t) {
      t.classList.remove('is-active');
      t.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-pressed', 'true');

    dinoCards.forEach(function (card) {
      card.hidden = !(filter === 'all' || card.dataset.type === filter);
    });
  });
});

// 05 개발 일지 — 화살표를 누르면 글 카드가 한 장씩 넘어간다
const track = document.getElementById('blog-track');
const prevBtn = document.querySelector('.arrow-prev');
const nextBtn = document.querySelector('.arrow-next');

function cardStep() {
  const card = track.querySelector('.post-card');
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return card.getBoundingClientRect().width + gap;
}

function updateArrows() {
  const max = track.scrollWidth - track.clientWidth - 2;
  prevBtn.disabled = track.scrollLeft <= 2;
  nextBtn.disabled = track.scrollLeft >= max;
}

prevBtn.addEventListener('click', function () {
  track.scrollBy({ left: -cardStep() });
});
nextBtn.addEventListener('click', function () {
  track.scrollBy({ left: cardStep() });
});
track.addEventListener('scroll', updateArrows);
window.addEventListener('resize', updateArrows);
updateArrows();

// 07 함께 만들기 — 글자 수 세기와 답 복사하기
const form = document.getElementById('join-form');
const msg = document.getElementById('msg');
const msgCount = document.getElementById('msg-count');
const statusText = document.getElementById('form-status');

msg.addEventListener('input', function () {
  msgCount.textContent = msg.value.length;
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const answer =
    '[공룡 생존 게임 함께 만들기]\n' +
    '닉네임: ' + form.nick.value.trim() + '\n' +
    '하고 싶은 일: ' + form.role.value.trim() + '\n' +
    '하고 싶은 말: ' + msg.value.trim();

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(answer).then(function () {
      statusText.textContent = '복사했어요. 단톡방에 붙여 넣어 주세요.';
    }, function () {
      showForManualCopy(answer);
    });
  } else {
    showForManualCopy(answer);
  }
});

// 복사가 막힌 브라우저 — 메시지 칸에 답을 넣고 선택해 둔다
function showForManualCopy(answer) {
  msg.value = answer;
  msg.focus();
  msg.select();
  msgCount.textContent = msg.value.length;
  statusText.textContent = '자동 복사가 막혀 있어요. 메시지 칸에 정리된 답을 선택해 두었으니 Ctrl + C로 복사해 주세요.';
}
