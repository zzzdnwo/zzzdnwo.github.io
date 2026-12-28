// 열린 대화상자마다 방문 기록을 하나씩 추가해 뒤로가기로 안쪽부터 닫는다.
// 주소는 그대로 두고 history.state의 dialogDepth로 몇 번째 대화상자인지 구분한다.
const openDialogs = [];
let traversing = false;
let listening = false;

function getDepth() {
  return window.history.state?.dialogDepth ?? 0;
}

// 이력서 목차처럼 주소에 #이 있으면 돌아올 때 브라우저가 그 위치로 스크롤과 포커스를 옮긴다.
// 대화상자가 열린 동안에는 #을 state에 보관하고 닫으면 주소에 되돌린다.
function hideHash() {
  const { pathname, search, hash } = window.location;
  if (hash) window.history.replaceState({ ...window.history.state, hiddenHash: hash }, '', pathname + search);
}

function restoreHash() {
  const { hiddenHash, ...state } = window.history.state ?? {};
  if (hiddenHash) window.history.replaceState(state, '', hiddenHash);
}

// 버튼이나 Escape로 닫아 남은 기록은 되돌리고, 새로 연 대화상자의 기록은 추가한다.
function syncHistory() {
  if (traversing) return;
  const extra = getDepth() - openDialogs.length;
  if (extra > 0) {
    traversing = true;
    window.history.go(-extra);
    return;
  }
  if (extra < 0 && getDepth() === 0) hideHash();
  for (let depth = getDepth() + 1; depth <= openDialogs.length; depth++) {
    const { hiddenHash, ...state } = window.history.state ?? {};
    window.history.pushState({ ...state, dialogDepth: depth }, '');
  }
}

function handlePopState() {
  restoreHash();
  if (traversing) traversing = false;
  else openDialogs.splice(getDepth()).reverse().forEach(close => close());
  syncHistory();
}

export default function registerDialog(close) {
  if (!listening) {
    window.addEventListener('popstate', handlePopState);
    listening = true;
  }
  openDialogs.push(close);
  syncHistory();

  return () => {
    const index = openDialogs.indexOf(close);
    // 뒤로가기로 닫힌 대화상자는 이미 목록에서 빠져 있다.
    if (index < 0) return;
    openDialogs.splice(index, 1);
    syncHistory();
  };
}
