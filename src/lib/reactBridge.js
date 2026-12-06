const React = window.React;
const ReactDOM = window.ReactDOM;
const MotionLib = window.Motion || {};
const htmLib = window.htm;

export const html = htmLib.bind(React.createElement);
export const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  useLayoutEffect,
} = React;

export const motion = MotionLib.motion;
export const AnimatePresence = MotionLib.AnimatePresence;
export { React, ReactDOM };
