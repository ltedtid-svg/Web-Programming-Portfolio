

// ========== 1. 햄버거 메뉴 ==========
const hamburgerBtn = document.querySelector('#hamburger-btn');
const menu = document.querySelector('#menu');

hamburgerBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

document.querySelectorAll('#menu a').forEach((link) => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
    });
});


// ========== 2. 다크 모드 ==========
const modeBtn = document.querySelector('#mode-btn');

modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        modeBtn.textContent = '라이트 모드';
    } else {
        modeBtn.textContent = '다크 모드';
    }
});


// ========== 3. 탭 메뉴 ==========
const tabBtns = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');

        document.querySelector(`#${btn.dataset.tab}`).classList.add('active');
    });
});


// ========== 4. 프로젝트 모달 ==========
const modal = document.querySelector('#modal');
const closeBtn = modal.querySelector('.close');

function closeModal() {
    modal.classList.remove('show');
}

document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
        document.querySelector('#m-title').textContent = card.dataset.title;
        document.querySelector('#m-period').textContent = card.dataset.period;
        document.querySelector('#m-role').textContent = card.dataset.role;
        document.querySelector('#m-stack').textContent = card.dataset.stack;
        document.querySelector('#m-problem').textContent = card.dataset.problem;
        document.querySelector('#m-link').href = card.dataset.link;

        modal.classList.add('show');
    });
});

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
