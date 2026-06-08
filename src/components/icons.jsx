import React from "react";

export const CasesNext = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="feather feather-arrow-right"
    {...props}
  >
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export const RightArrow = CasesNext;

export const CasesPrev = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="feather feather-arrow-left"
    {...props}
  >
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export const UpArrow = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 64 64"
    {...props}
  >
    <g id="Group_1" data-name="Group 1" transform="translate(-152 -439)">
      <line
        id="Line_1"
        data-name="Line 1"
        y1="14.91"
        transform="translate(184 463.788)"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path
        id="Path_1"
        data-name="Path 1"
        d="M6,9.155,10.949,5"
        transform="translate(173.051 458.302)"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path
        id="Path_2"
        data-name="Path 2"
        d="M10.949,5,15.9,9.155"
        transform="translate(173.051 458.302)"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <g
        id="Ellipse_1"
        data-name="Ellipse 1"
        transform="translate(152 439)"
        fill="none"
        stroke="rgba(0,0,0,0.2)"
        strokeWidth="2.5"
      >
        <circle cx="32" cy="32" r="32" stroke="none" />
        <circle id="circle" cx="32" cy="32" r="30.75" fill="none" />
      </g>
    </g>
  </svg>
);
