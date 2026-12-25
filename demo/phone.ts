// The width at which the bench changes to its phone layout. demo.css has the same number.

export const PHONE_PX = 860;

export function is_phone(): boolean {
  return innerWidth < PHONE_PX;
}
