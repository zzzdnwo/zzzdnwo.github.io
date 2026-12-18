// 지정한 항목을 앞으로 옮기고 나머지는 원래 순서대로 유지합니다.
export default function prioritize(items, ids) {
  if (!ids?.length) return items;
  const order = new Map(ids.map((id, index) => [id, index]));
  const rank = item => order.get(item.id) ?? ids.length;
  return [...items].sort((a, b) => rank(a) - rank(b));
}
