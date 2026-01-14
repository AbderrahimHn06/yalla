import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH_0 } = Dimensions.get("window");

export const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH_0 / 375) * size));

export const SCREEN_WIDTH = SCREEN_WIDTH_0;
