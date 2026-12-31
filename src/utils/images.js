// Builds a Pexels image link that is already cropped and resized,
// so phones never download a huge photo.
export function getPhotoUrl(photo, width, ratio = 4 / 3) {
  const height = Math.round(width * ratio)
  return `https://images.pexels.com/photos/${photo}/pexels-photo-${photo}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`
}

// Lists several sizes. The browser picks the best one for the screen.
export function getPhotoSrcSet(photo, ratio) {
  return [320, 480, 640, 960, 1280]
    .map((width) => `${getPhotoUrl(photo, width, ratio)} ${width}w`)
    .join(', ')
}
