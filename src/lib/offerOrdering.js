const proxyOrder = ['p6', 'p7', 'p3', 'p4', 'p9', 'p10', 'p2', 'p1', 'p8', 'p5', 'p11'];

export const compareProxyOffers = (first, second) => {
  const firstIndex = proxyOrder.indexOf(first.id);
  const secondIndex = proxyOrder.indexOf(second.id);
  return firstIndex < 0 || secondIndex < 0 ? 0 : firstIndex - secondIndex;
};

export const orderAntidetectAllOffers = offers => {
  const followingIds = ['ant-linken-sphere', 'ant-shardx'];
  const following = followingIds.map(id => offers.find(offer => offer.id === id)).filter(Boolean);
  if (!offers.some(offer => offer.id === 'ant-vision') || following.length !== followingIds.length) return offers;
  const ordered = offers.filter(offer => !followingIds.includes(offer.id));
  ordered.splice(ordered.findIndex(offer => offer.id === 'ant-vision') + 1, 0, ...following);
  return ordered;
};
