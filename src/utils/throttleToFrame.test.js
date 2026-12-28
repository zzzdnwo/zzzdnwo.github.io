import throttleToFrame from './throttleToFrame';

let frames;

beforeEach(() => {
  frames = new Map();
  let id = 0;
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    frames.set(id, callback);
    return id++;
  });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(frame => frames.delete(frame));
});

afterEach(() => jest.restoreAllMocks());

function runFrame() {
  const callbacks = [...frames.values()];
  frames.clear();
  callbacks.forEach(callback => callback());
}

test('한 프레임에 여러 번 호출해도 한 번만 실행하고 다음 프레임에 다시 예약한다', () => {
  const callback = jest.fn();
  const schedule = throttleToFrame(callback);
  schedule();
  schedule();
  expect(callback).not.toHaveBeenCalled();
  runFrame();
  expect(callback).toHaveBeenCalledTimes(1);
  schedule();
  runFrame();
  expect(callback).toHaveBeenCalledTimes(2);
});

test('취소하면 예약된 실행을 버리고 이후 호출은 다시 예약한다', () => {
  const callback = jest.fn();
  const schedule = throttleToFrame(callback);
  schedule();
  schedule.cancel();
  runFrame();
  expect(callback).not.toHaveBeenCalled();
  schedule();
  runFrame();
  expect(callback).toHaveBeenCalledTimes(1);
});
