import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from "react-native-svg";

export default function ContactIllustration() {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Customer support representative ready to help"
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 640 500"
        preserveAspectRatio="xMidYMid meet"
      >
        <Path
          fill="#dcecff"
          d="M92 82C155 17 264 50 326 104c52-41 133-87 195-46 55 37 31 116 64 169 39 61 47 139-9 190-50 46-116 26-173 29-78 3-139 47-219 21C99 445 33 396 53 317c15-59-22-181 39-235Z"
        />
        <Path
          fill="#bcd7fb"
          d="M104 149c29-53 112-48 183-51 64-2 115-35 177-12 57 21 55 88 95 129 49 50 53 120 5 163-46 41-110 21-163 34-82 20-175 54-238 1-49-42-9-112-47-166-19-26-29-65-12-98Z"
        />
        <Path
          fill="#66aaf8"
          d="M91 260c-10-28-3-47 8-46 13 1 4 25 21 34 15 8 18 29 9 44-5 9-9 17-11 27-9-25-20-35-27-59Zm51 39c-18-24-14-49-3-49 14 0 6 24 23 37 15 12 16 32 7 47-5 8-10 18-12 29-7-26-9-42-15-64Zm-42 17c-21-19-22-43-10-45 13-2 12 21 31 30 17 8 24 27 18 44-3 10-6 20-5 31-15-24-19-41-34-60Zm37 20c-11-25 0-44 10-39 11 5-2 21 9 37 11 15 8 34-4 45-7 7-13 13-17 23 0-27 8-45 2-66Z"
        />
        <Path
          d="M107 293c13 45 21 86 23 133m-4-55-27-31m32 47 24-33m-43 5-31-23"
          fill="none"
          stroke="#2862a8"
          strokeLinecap="round"
          strokeWidth={4}
        />
        <Path fill="#ffffff" d="m91 415 76 1-10 45c-2 8-9 13-18 13h-19c-9 0-16-5-18-14l-11-45Z" />

        <Path fill="#237ef0" d="M238 309c-21 2-32 19-32 43v86h53V327c0-12-8-19-21-18Z" />
        <Path fill="#253f7c" d="M267 212c-26 7-44 24-49 57l-14 145c29 24 89 30 155 17l-15-175c-8-32-37-52-77-44Z" />
        <Path fill="#203b78" d="M350 224c31 7 47 27 52 62l13 131-61 7-24-154c-5-24-1-42 20-46Z" />
        <Path
          d="m278 229-5 128m68-127 26 61-19 22 17 51"
          fill="none"
          stroke="#8395c1"
          strokeLinecap="round"
          strokeWidth={3}
        />

        <Path fill="#f3a18a" d="m292 179-4 48c17 18 41 22 57 8l-9-54-44-2Z" />
        <Path fill="#f3a18a" d="M283 112c-3-40 24-65 61-57 37 8 52 41 41 83l-12 44c-6 21-30 32-49 21l-23-14c-17-10-27-41-18-77Z" />
        <Path fill="#263f7c" d="M279 124c-13-37 0-72 27-83 26-11 65-1 75 13 20-6 35 6 29 22-6 15-30 22-56 13l-35-10c-1 19-10 36-26 51l-4 24-10-30Z" />
        <Path
          d="M303 115c9-6 17-6 24-2m24 3c8-4 16-2 21 3"
          fill="none"
          stroke="#203b78"
          strokeLinecap="round"
          strokeWidth={5}
        />
        <Ellipse cx={319} cy={128} fill="#203b78" rx={4} ry={7} />
        <Ellipse cx={354} cy={130} fill="#203b78" rx={4} ry={7} />
        <Path
          d="m341 128-3 17 8 2m-13 12c8 7 19 7 26 0"
          fill="none"
          stroke="#bd5e65"
          strokeLinecap="round"
          strokeWidth={3}
        />
        <Path fill="#f3a18a" d="M296 144c-10-2-15 5-11 15 3 8 10 12 17 10" />
        <Path d="M289 85c5-25 25-42 51-44" fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.8} />
        <Circle cx={284} cy={126} r={20} fill="#ffffff" stroke="#9eacd2" strokeWidth={3} />
        <Circle cx={284} cy={126} r={11} fill="none" stroke="#9eacd2" strokeWidth={2} />
        <Path fill="#203b78" d="M316 161c7-4 14 0 15 6 1 8-9 11-16 5-6-4-5-8 1-11Z" />

        <Path fill="#ffffff" d="M314 213c11 9 25 9 37 0l17 26-13 139h-44l-9-138 12-27Z" />
        <Path fill="#f3a18a" d="M320 358c18-4 31-2 44 6l12 12-9 7-18-10c-9-3-20 1-31 2l-15-8 17-9Zm-2 20 24 3 15 11-6 7-19-10-20-3-13-7 19-1Z" />
        <Path fill="#253f7c" d="m211 340 9-67c4-26 20-43 46-51l15 139-9 26c-31-1-52-16-61-47Z" />
        <Path fill="#253f7c" d="m377 231 19 10c17 9 26 28 27 53l5 102-23 4-23-93-17-48 12-28Z" />

        <Path fill="#ffffff" d="M426 310h176l-54 120H371l55-120Z" />
        <Path fill="#e4e9f4" d="M420 310h182l-7 14H414l6-14Zm-48 120h176l-7 14H365l7-14Z" />
        <Ellipse cx={505} cy={369} fill="#d7dce8" rx={20} ry={10} />
        <Path fill="#7385b1" d="M88 430h520v12H88z" />
        <Path fill="#53699f" d="M99 442h490v40H99z" />
        <Path fill="#7889b5" d="M300 442h289v40H300z" />

        <Path fill="#ffffff" d="M95 105h72c8 0 14 6 14 14v27c0 8-6 14-14 14h-6l-20 13v-13H95c-8 0-14-6-14-14v-27c0-8 6-14 14-14Z" />
        <Circle cx={115} cy={132} r={5} fill="#263f7c" />
        <Circle cx={133} cy={132} r={5} fill="#263f7c" />
        <Circle cx={151} cy={132} r={5} fill="#263f7c" />
        <Path fill="#5aa4f8" d="M465 32h153c15 0 27 12 27 27v63c0 15-12 27-27 27h-73l-28 34 10-34h-62c-15 0-27-12-27-27V59c0-15 12-27 27-27Z" />
        <Path
          d="M486 67h112m-112 19h112m-112 19h82"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeWidth={7}
        />
        <Path fill="#ffffff" d="m420 188 42 1-1 32-43-1 2-32Z" />
        <Path
          d="m420 189 20 17 21-16m-42 30 15-15m27 15-15-15"
          fill="none"
          stroke="#7d8fb7"
          strokeWidth={3}
        />
        <Circle cx={469} cy={187} r={15} fill="#ff674e" />
        <SvgText
          x={469}
          y={193}
          fill="#ffffff"
          fontFamily="Arial"
          fontSize={16}
          fontWeight="700"
          textAnchor="middle"
        >
          85
        </SvgText>
        <Rect x={520} y={214} width={87} height={44} rx={10} fill="#5aa4f8" />
        <Path fill="#263f7c" d="M540 228c0-5 6-8 10-4l6 8-5 4c3 7 7 11 13 14l4-5 8 5c4 3 2 10-3 11-15 2-35-18-33-33Z" />
        <Path
          d="M572 228h23m-6-6 6 6-6 6m5 10h-23m6-6-6 6 6 6"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={3}
        />
        <Rect x={538} y={163} width={84} height={25} rx={8} fill="#263f7c" />
        <SvgText
          x={580}
          y={181}
          fill="#ffffff"
          fontFamily="Arial"
          fontSize={18}
          fontWeight="700"
          textAnchor="middle"
        >
          ✳ ✳ ✳ ✳
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 570,
    aspectRatio: 640 / 500,
    alignSelf: "center",
    marginBottom: 34,
  },
});
