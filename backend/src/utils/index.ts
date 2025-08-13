export const generateRefId = (): string => {
  const getRandomSegment = () => Math.random().toString(36).substring(2, 6);

  return `${getRandomSegment()}-${getRandomSegment()}-${getRandomSegment()}-${getRandomSegment()}`;
};
