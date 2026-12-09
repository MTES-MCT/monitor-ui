import { IconBox } from '../elements/IconBox'

import type { IconProps } from '../types/definitions'

export function Justice({ color, size, title, ...nativeProps }: IconProps) {
  return (
    <IconBox $color={color} $size={size} title={title}>
      <svg fill="none" height="16" viewBox="0 0 18 16" width="18" {...nativeProps}>
        <path
          clipRule="evenodd"
          d="M9.44083 0V1.065L13.6075 2.455L16.6342 1.44667L17.1617 3.02667L14.635 3.86917L17.215 10.9625C16.305 11.91 15.0242 12.5 13.6075 12.5C12.19 12.5 10.91 11.91 10 10.9625L12.5783 3.86917L9.44083 2.8225V14.1667H12.7742V15.8333H4.44083V14.1667H7.77417V2.8225L4.63417 3.86917L7.21417 10.9625C6.305 11.91 5.02417 12.5 3.6075 12.5C2.19 12.5 0.91 11.91 0 10.9625L2.57833 3.86917L0.0533333 3.0275L0.580833 1.44583L3.6075 2.45417L7.77417 1.065V0H9.44083ZM13.6075 5.91917L12.4258 9.16667H14.7883L13.6075 5.91917ZM3.6075 5.91917L2.42583 9.16667H4.78833L3.6075 5.91917Z"
          fill="#3B4559"
          fillRule="evenodd"
        />
      </svg>
    </IconBox>
  )
}
