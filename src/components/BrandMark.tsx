import React from "react";
import { Link } from "react-router-dom";

export const HyperbolicMark: React.FC<{ className?: string }> = ({
  className = "w-7 h-7",
}) => (
  <svg
    viewBox="0 0 52 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M1.17374 40.438C0.920158 41.0455 0.788964 41.6972 0.787668 42.3556C0.787668 45.0847 3.09359 47.5748 6.90525 49.482C7.25319 49.6512 7.63267 49.7456 8.01927 49.7593C8.40589 49.7729 8.79108 49.7054 9.15007 49.5612C9.50907 49.417 9.8339 49.1992 10.1037 48.9218C10.3736 48.6444 10.5824 48.3136 10.7169 47.9507L14.9639 37.73C15.7076 35.9512 16.2948 34.1109 16.7187 32.2298C8.8497 33.5505 2.91813 36.5675 1.27554 40.2588L1.20883 40.4169L1.17374 40.438ZM16.7052 17.533C16.2814 15.652 15.6941 13.8116 14.9503 12.0328L10.7034 1.80865C10.5682 1.44582 10.3587 1.11534 10.0884 0.838345C9.81807 0.561352 9.49284 0.343933 9.13362 0.200047C8.77438 0.05616 8.38911 -0.0108795 8.00244 0.00294113C7.61577 0.0169029 7.23626 0.111584 6.88827 0.280903C3.08013 2.18447 0.77417 4.67824 0.77417 7.40712C0.775742 8.06561 0.906925 8.71717 1.16024 9.32493V9.34594L1.22695 9.50406C2.90464 13.1954 8.83621 16.2089 16.7052 17.533ZM44.4138 0.280903C48.2255 2.18447 50.5314 4.67824 50.5314 7.40712C50.5214 8.06685 50.3831 8.71814 50.1242 9.32493L50.0681 9.45486C48.4396 13.1708 42.4939 16.2018 34.6004 17.533C35.0242 15.652 35.6113 13.8116 36.3552 12.0328L40.6021 1.80865C40.7364 1.44569 40.9453 1.11478 41.2152 0.837513C41.4851 0.560246 41.8101 0.342552 42.1692 0.198662C42.5284 0.0547752 42.9136 -0.0122643 43.3003 0.00183487C43.6869 0.015934 44.0661 0.111031 44.4138 0.280903ZM34.6246 32.2298C35.0405 34.1093 35.6206 35.9487 36.3584 37.7265L40.6054 47.9507C40.7397 48.3136 40.9487 48.6444 41.2185 48.9218C41.4883 49.1992 41.8131 49.417 42.1722 49.5612C42.5312 49.7054 42.9164 49.7729 43.303 49.7593C43.6896 49.7456 44.069 49.6512 44.4169 49.482C48.2286 47.5748 50.5346 45.0847 50.5346 42.3556C50.5315 41.6974 50.4005 41.046 50.1485 40.438L50.0924 40.308C48.4708 36.5921 42.5041 33.5574 34.6246 32.2298ZM34.3566 19.7084C39.9443 18.848 44.5876 17.1727 47.7921 14.9845L46.8831 17.1656C44.8472 22.1033 44.8472 27.6467 46.8831 32.5844L47.7851 34.7584C44.5771 32.5703 39.9336 30.9126 34.3531 30.0415L34.2056 30.0204C31.3759 29.5919 28.5177 29.3794 25.6557 29.3847C22.8008 29.3804 19.9497 29.593 17.1269 30.0204L16.9795 30.0415C11.3954 30.8985 6.75195 32.5739 3.54398 34.762L4.44949 32.5844C6.48536 27.6467 6.48536 22.1033 4.44949 17.1656L3.54398 14.9845C6.7379 17.1832 11.3814 18.848 16.9654 19.7084L17.1129 19.7296C22.7805 20.5725 28.5415 20.5725 34.2092 19.7296L34.3566 19.7084Z"
      fill="#594CE9"
    />
  </svg>
);

const HYPERBOLIC_MARK_PATH =
  "M1.17374 40.438C0.920158 41.0455 0.788964 41.6972 0.787668 42.3556C0.787668 45.0847 3.09359 47.5748 6.90525 49.482C7.25319 49.6512 7.63267 49.7456 8.01927 49.7593C8.40589 49.7729 8.79108 49.7054 9.15007 49.5612C9.50907 49.417 9.8339 49.1992 10.1037 48.9218C10.3736 48.6444 10.5824 48.3136 10.7169 47.9507L14.9639 37.73C15.7076 35.9512 16.2948 34.1109 16.7187 32.2298C8.8497 33.5505 2.91813 36.5675 1.27554 40.2588L1.20883 40.4169L1.17374 40.438ZM16.7052 17.533C16.2814 15.652 15.6941 13.8116 14.9503 12.0328L10.7034 1.80865C10.5682 1.44582 10.3587 1.11534 10.0884 0.838345C9.81807 0.561352 9.49284 0.343933 9.13362 0.200047C8.77438 0.05616 8.38911 -0.0108795 8.00244 0.00294113C7.61577 0.0169029 7.23626 0.111584 6.88827 0.280903C3.08013 2.18447 0.77417 4.67824 0.77417 7.40712C0.775742 8.06561 0.906925 8.71717 1.16024 9.32493V9.34594L1.22695 9.50406C2.90464 13.1954 8.83621 16.2089 16.7052 17.533ZM44.4138 0.280903C48.2255 2.18447 50.5314 4.67824 50.5314 7.40712C50.5214 8.06685 50.3831 8.71814 50.1242 9.32493L50.0681 9.45486C48.4396 13.1708 42.4939 16.2018 34.6004 17.533C35.0242 15.652 35.6113 13.8116 36.3552 12.0328L40.6021 1.80865C40.7364 1.44569 40.9453 1.11478 41.2152 0.837513C41.4851 0.560246 41.8101 0.342552 42.1692 0.198662C42.5284 0.0547752 42.9136 -0.0122643 43.3003 0.00183487C43.6869 0.015934 44.0661 0.111031 44.4138 0.280903ZM34.6246 32.2298C35.0405 34.1093 35.6206 35.9487 36.3584 37.7265L40.6054 47.9507C40.7397 48.3136 40.9487 48.6444 41.2185 48.9218C41.4883 49.1992 41.8131 49.417 42.1722 49.5612C42.5312 49.7054 42.9164 49.7729 43.303 49.7593C43.6896 49.7456 44.069 49.6512 44.4169 49.482C48.2286 47.5748 50.5346 45.0847 50.5346 42.3556C50.5315 41.6974 50.4005 41.046 50.1485 40.438L50.0924 40.308C48.4708 36.5921 42.5041 33.5574 34.6246 32.2298ZM34.3566 19.7084C39.9443 18.848 44.5876 17.1727 47.7921 14.9845L46.8831 17.1656C44.8472 22.1033 44.8472 27.6467 46.8831 32.5844L47.7851 34.7584C44.5771 32.5703 39.9336 30.9126 34.3531 30.0415L34.2056 30.0204C31.3759 29.5919 28.5177 29.3794 25.6557 29.3847C22.8008 29.3804 19.9497 29.593 17.1269 30.0204L16.9795 30.0415C11.3954 30.8985 6.75195 32.5739 3.54398 34.762L4.44949 32.5844C6.48536 27.6467 6.48536 22.1033 4.44949 17.1656L3.54398 14.9845C6.7379 17.1832 11.3814 18.848 16.9654 19.7084L17.1129 19.7296C22.7805 20.5725 28.5415 20.5725 34.2092 19.7296L34.3566 19.7084Z";

const HYPERBOLIC_WORDMARK_PATH =
  "M75.6394 40.7176V9.36344H79.8066V23.2514H95.7107V9.36344H99.8778V40.7217H95.7107V26.9687H79.8066V40.7217H75.6394V40.7176ZM120.513 16.0825H124.946L112.85 46.0503C112.314 47.4408 111.014 48.3363 109.488 48.3363H102.008V44.8439H109.222L111.418 39.3803L102.013 16.0866H106.446L113.48 34.8124L120.513 16.0866V16.0825ZM131.007 17.8737C131.007 18.8143 131.007 19.6199 130.917 20.6505H131.007C132.753 17.4238 135.89 15.4527 139.877 15.4527C146.016 15.4527 151.209 19.9757 151.209 28.2651C151.209 36.5545 146.011 41.3474 139.877 41.3474C135.89 41.3474 132.753 39.3763 131.007 36.1496H130.917C131.007 37.1802 131.007 37.9858 131.007 38.9264V48.3323H126.975V16.0825H131.007V17.8737ZM138.937 37.8509C143.685 37.8959 147.001 33.9986 147.001 28.2651C147.001 22.5316 143.685 18.9042 138.937 18.9492C134.144 18.9942 130.962 22.8015 130.962 28.2201C130.962 33.6387 134.144 37.8059 138.937 37.8509ZM176.237 26.5189V29.7455H156.975C157.466 34.8083 160.513 37.855 164.725 37.855C168.042 37.855 170.683 35.9738 171.669 33.152H176.012C174.981 37.9 170.593 41.3515 164.725 41.3515C157.556 41.3515 152.718 36.1987 152.718 28.4041C152.718 20.6096 157.646 15.4568 164.725 15.4568C171.354 15.4568 176.237 20.2047 176.237 26.523V26.5189ZM164.725 18.9492C160.423 18.9492 157.511 22.1308 157.02 26.1631H172.16C171.71 21.9509 168.888 18.9492 164.725 18.9492ZM179.235 40.7176V16.0784H183.177V20.3805H183.267C184.432 18.0045 186.673 15.4527 190.612 15.4527H192.988V18.9451H190.076C185.954 18.9451 183.267 21.6769 183.267 26.8297V40.7176H179.235ZM199.024 17.8737C199.024 18.8143 199.024 19.6199 198.934 20.6505H199.024C200.77 17.4238 203.906 15.4527 207.894 15.4527C214.032 15.4527 219.226 19.9757 219.226 28.2651C219.226 36.5545 214.028 41.3474 207.894 41.3474C203.906 41.3474 200.77 39.3763 199.024 36.1496H198.934C199.024 37.1802 199.024 37.9858 199.024 38.9264V40.7176H194.991V4.88135H199.024V17.8737ZM206.953 37.8509C211.701 37.8959 215.018 33.9986 215.018 28.2651C215.018 22.5316 211.701 18.9042 206.953 18.9492C202.16 18.9942 198.979 22.8015 198.979 28.2201C198.979 33.6387 202.16 37.8059 206.953 37.8509ZM233.784 41.3474C226.975 41.3474 221.553 36.6445 221.553 28.4C221.553 20.1556 226.971 15.4527 233.784 15.4527C240.597 15.4527 246.012 20.1106 246.012 28.4C246.012 36.6895 240.593 41.3474 233.784 41.3474ZM233.784 37.8509C238.262 37.8059 241.804 34.6243 241.804 28.4C241.804 22.1758 238.266 18.9942 233.784 18.9492C229.306 18.9042 225.765 22.1308 225.765 28.4C225.765 34.6692 229.302 37.8959 233.784 37.8509ZM248.212 40.7176V4.88135H252.244V40.7176H248.212ZM256.579 11.9153V7.7031H260.791V11.9153H256.579ZM256.669 40.7176V16.0784H260.701V40.7176H256.669ZM275.878 41.3474C268.574 41.3474 263.646 36.1946 263.646 28.3551C263.646 20.5155 268.214 15.4527 275.878 15.4527C282.867 15.4527 286.719 19.9757 287.255 25.4883H283.042C282.772 21.9959 280.266 18.9492 275.873 18.9492C270.901 18.9492 267.854 22.8465 267.854 28.3551C267.854 34.1785 271.346 37.8509 275.873 37.8509C280.401 37.8509 282.637 34.5343 283.042 31.8025H287.255C286.584 36.8203 282.642 41.3433 275.878 41.3433V41.3474Z";

export const HyperbolicFullLogo: React.FC<{ className?: string }> = ({
  className = "h-[27px] w-auto",
}) => (
  <svg
    width="288"
    height="50"
    viewBox="0 0 288 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Hyperbolic"
  >
    <path d={HYPERBOLIC_MARK_PATH} fill="#594CE9" />
    <path d={HYPERBOLIC_WORDMARK_PATH} fill="#594CE9" />
  </svg>
);

export const HyperbolicHeaderMorphLogo: React.FC<{ compact: boolean }> = ({
  compact,
}) => (
  <span className="relative inline-flex items-center">
    <span
      aria-hidden="true"
      className="hb-header-circle pointer-events-none absolute top-[-10%] left-[-1%] h-[9.23077vw] w-[9.23077vw] md:h-[2.5vw] md:w-[2.5vw]"
      style={{
        opacity: compact ? 1 : 0,
        transform: compact ? "scale(1)" : "scale(0)",
      }}
    />
    <svg
      width="288"
      height="50"
      viewBox="0 0 288 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative h-[6.92308vw] md:h-[1.875vw] w-auto overflow-visible"
      aria-label="Hyperbolic"
    >
      <path
        d={HYPERBOLIC_MARK_PATH}
        fill="#594CE9"
        style={{
          transformOrigin: "25px 25px",
          transform: compact ? "scale(0.84)" : "scale(1)",
          transition: "transform 0.5s var(--ease-out-expo)",
        }}
      />
      <path
        d={HYPERBOLIC_WORDMARK_PATH}
        fill="#594CE9"
        style={{
          opacity: compact ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      />
    </svg>
  </span>
);

export const GridToggleIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`text-[#594CE9] transition-transform duration-300 ${open ? "rotate-45" : ""}`}
    aria-hidden="true"
  >
    <path fillRule="evenodd" clipRule="evenodd" d="M5.375 1.125H1.125V5.375H5.375V1.125Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M6.625 1.125H10.875V5.375H6.625V1.125Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M10.875 6.625H6.625V10.875H10.875V6.625Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M5.375 6.625H1.125V10.875H5.375V6.625Z" fill="currentColor" />
  </svg>
);

export const DiamondCrosshair: React.FC<{
  active?: boolean;
  className?: string;
}> = ({ active = false, className = "w-8 h-8" }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M5.33337 16L26.6667 16" stroke="#594CE9" strokeWidth="1" />
    <path
      d="M16 5.3335L16 26.6668"
      stroke="#594CE9"
      strokeWidth="1"
      className={`origin-center transition-all duration-300 ${
        active ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
      }`}
    />
    <rect
      x="12.6104"
      y="15.999"
      width="4.4"
      height="4.4"
      transform="rotate(-45 12.6104 15.999)"
      fill="#594CE9"
    />
  </svg>
);

export const CircleChevronIcon: React.FC<{ active?: boolean }> = ({
  active = false,
}) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 md:h-[1.111vw] md:w-[1.111vw] shrink-0 transition-transform duration-300"
    aria-hidden="true"
  >
    <circle
      cx="8"
      cy="8"
      r="7.5"
      fill={active ? "#594CE9" : "#FFFFFF"}
      stroke={active ? "#594CE9" : "#EBEBEB"}
      className="transition-colors duration-200"
    />
    <path
      d="M6.99972 5.19531L6.52832 5.66672L8.86165 8.00005L6.52832 10.3334L6.99972 10.8048L9.80446 8.00005L6.99972 5.19531Z"
      fill={active ? "#FFFFFF" : "#594CE9"}
      stroke={active ? "#FFFFFF" : "#594CE9"}
      strokeWidth="0.3"
      strokeLinecap="square"
      className="transition-colors duration-200"
    />
  </svg>
);

export const RevealEyebrow: React.FC<{
  children: React.ReactNode;
  className?: string;
  forceActive?: boolean;
}> = ({ children, className = "", forceActive = false }) => {
  return (
    <h6 className={`hb-eyebrow ${forceActive ? "is-active" : ""} ${className}`}>
      <div className="hb-eyebrow-bg" aria-hidden="true" />
      <span className="relative z-10">{children}</span>
    </h6>
  );
};

export const HeroWireframeLogo: React.FC<{
  svgRef?: React.RefObject<SVGSVGElement | null>;
}> = ({ svgRef }) => (
  <svg
    ref={svgRef}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 144.08 66.76"
    aria-hidden="true"
    className="hb-wireframe-logo pointer-events-none absolute bottom-[31.25vh] right-[50.245vh] w-[15.93vh] h-auto text-[#594CE9]"
  >
    <path
      d="M.77,61.11c-.12.47-.17.95-.16,1.41.05,1.93,1.25,3.37,3.19,4.18.18.07.37.08.56.04.19-.05.39-.15.56-.3.18-.15.34-.36.47-.59.13-.24.23-.5.29-.78l1.95-7.85c.34-1.37.61-2.75.78-4.15-3.92,2.06-6.85,5.05-7.61,7.9l-.03.12-.02.02ZM8.16,42.65c-.25-1.27-.57-2.49-.97-3.65l-2.31-6.64c-.07-.24-.18-.44-.33-.6-.14-.16-.31-.27-.49-.32-.18-.05-.38-.04-.57.02-.19.07-.38.19-.55.36C1.07,33.73-.05,35.82,0,37.76c.01.47.09.91.23,1.3h0s.04.12.04.12c.9,2.38,3.93,3.66,7.9,3.48ZM21.76,26.46c1.94.8,3.14,2.24,3.19,4.18,0,.47-.05.95-.17,1.42l-.03.1c-.75,2.87-3.68,5.87-7.62,7.94.18-1.39.44-2.78.79-4.15l1.95-7.85c.06-.28.16-.54.29-.78.13-.24.29-.44.47-.59.18-.15.37-.26.56-.3.19-.05.39-.03.56.04ZM17.4,50.51c.24,1.27.56,2.49.96,3.65l2.31,6.64c.07.24.19.44.32.6.14.16.31.27.49.32.18.05.38.04.57-.02.19-.06.38-.19.55-.36,1.88-1.9,2.99-3.99,2.95-5.93-.01-.47-.09-.91-.23-1.3l-.03-.08c-.88-2.4-3.92-3.7-7.89-3.51ZM17.05,41.67c2.79-1.41,5.09-3.26,6.66-5.27l-.42,1.68c-.94,3.79-.84,7.72.27,10.93l.49,1.41c-1.65-1.09-4-1.6-6.82-1.42h-.07c-1.43.11-2.86.36-4.3.78-1.43.4-2.86.96-4.27,1.67l-.07.04c-2.79,1.41-5.09,3.26-6.66,5.27l.42-1.67c.94-3.79.84-7.72-.27-10.93l-.49-1.42c1.64,1.1,4,1.62,6.81,1.43h.07c2.86-.22,5.75-1.04,8.57-2.45l.07-.04Z"
      fill="currentColor"
    />
    <path
      d="M38.12,50.66l-.54-22.22,2.09-.6.24,9.84,7.98-2.27-.24-9.84,2.09-.6.54,22.22-2.09.6-.24-9.75-7.98,2.27.24,9.75-2.09.6h0ZM60.2,26.78l2.22-.63-5.55,22.97c-.24,1.06-.88,1.88-1.65,2.1l-3.75,1.07-.06-2.48,3.62-1.03,1.01-4.19-5.12-15.16,2.22-.63,3.85,12.27,3.2-14.28h0ZM65.49,26.55c.02.67.03,1.24,0,1.98h.05c.82-2.55,2.36-4.4,4.36-4.97,3.08-.88,5.76,1.58,5.9,7.46.14,5.87-2.38,10.01-5.46,10.89-2,.57-3.61-.38-4.54-2.42h-.05c.06.73.08,1.3.09,1.97l.16,6.67-2.02.58-.56-22.86,2.02-.58.03,1.27ZM69.81,39.57c2.38-.65,3.98-3.88,3.88-7.95-.1-4.06-1.82-6.16-4.2-5.45-2.4.72-3.93,3.87-3.84,7.71s1.76,6.34,4.16,5.69ZM88.32,26.21l.06,2.29-9.66,2.75c.33,3.52,1.91,5.24,4.02,4.64,1.66-.47,2.96-2.19,3.4-4.33l2.18-.62c-.44,3.51-2.58,6.59-5.52,7.43-3.59,1.03-6.11-1.93-6.24-7.46s2.25-9.88,5.8-10.89c3.32-.95,5.85,1.72,5.96,6.2h0ZM82.41,22.49c-2.16.62-3.56,3.29-3.74,6.21l7.59-2.17c-.3-2.92-1.77-4.64-3.85-4.05ZM90.06,35.84l-.42-17.46,1.98-.56.07,3.05h.05c.54-1.86,1.62-3.99,3.6-4.56l1.19-.34.06,2.48-1.46.42c-2.07.59-3.37,2.91-3.28,6.56l.24,9.84-2.02.58ZM99.59,16.82c.02.67.03,1.24,0,1.98h.04c.82-2.55,2.36-4.39,4.36-4.97,3.08-.88,5.76,1.58,5.9,7.46s-2.38,10.02-5.46,10.89c-2,.57-3.61-.38-4.54-2.42h-.04c.06.73.08,1.3.09,1.97l.03,1.27-2.02.58-.62-25.4,2.02-.58.22,9.21ZM103.91,29.84c2.38-.65,3.98-3.88,3.88-7.95s-1.82-6.16-4.2-5.45c-2.4.72-3.93,3.87-3.84,7.71.09,3.84,1.76,6.34,4.16,5.69ZM117.43,28.48c-3.41.97-6.21-1.58-6.36-7.43s2.49-9.95,5.91-10.93c3.42-.97,6.21,1.55,6.35,7.43.14,5.88-2.49,9.95-5.91,10.93ZM117.37,26.01c2.24-.67,3.97-3.43,3.86-7.85s-1.94-6.16-4.18-5.55c-2.25.61-3.97,3.4-3.86,7.84.11,4.44,1.94,6.22,4.18,5.55ZM124.65,25.98l-.62-25.4,2.02-.58.62,25.4-2.02.58ZM128.35,4.37l-.07-2.99,2.11-.6.07,2.99-2.11.6ZM128.89,24.77l-.42-17.46,2.02-.58.42,17.46-2.02.58ZM138.54,22.46c-3.66,1.04-6.22-1.9-6.36-7.46s2.07-9.8,5.91-10.89c3.5-1,5.51,1.65,5.88,5.49l-2.11.6c-.19-2.44-1.5-4.24-3.71-3.61-2.49.71-3.95,3.91-3.86,7.81.1,4.13,1.91,6.23,4.19,5.58,2.27-.65,3.33-3.32,3.49-5.31l2.11-.6c-.25,3.65-2.15,7.42-5.54,8.39h0Z"
      fill="currentColor"
    />
  </svg>
);

export const RollingButton: React.FC<{
  label: string;
  href: string;
  external?: boolean;
  variant?: "accent" | "light";
  className?: string;
}> = ({ label, href, external, variant = "accent", className = "" }) => {
  const classes = `hb-rolling-btn ${
    variant === "light" ? "is-light" : ""
  } ${className}`;

  const content = (
    <>
      <span className="hb-rolling-btn-bg" aria-hidden="true" />
      <span className="hb-rolling-text-wrap">
        <span className="hb-rolling-text hb-rolling-text-primary">{label}</span>
        <span className="hb-rolling-text hb-rolling-text-clone" aria-hidden="true">
          {label}
        </span>
      </span>
    </>
  );

  if (href === "#") {
    return (
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className={classes}
      >
        {content}
      </a>
    );
  }

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} className={classes}>
      {content}
    </Link>
  );
};

export const HeroToTrustedCurve: React.FC<{
  strokePathRef?: React.RefObject<SVGPathElement | null>;
  className?: string;
}> = ({ strokePathRef, className = "" }) => (
  <svg
    width="1440"
    height="214"
    viewBox="0 0 1440 214"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none hidden md:block ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0 0.999023C0 0.999023 506.401 0.999023 551.95 0.999023C597.5 0.999023 630 40.999 630 78.999C630 116.999 630 69.999 630 120.999C630 171.999 675 212.999 724 212.999C773 212.999 1440 212.999 1440 212.999"
      stroke="#EBEBEB"
      strokeWidth="2"
    />
    <path
      ref={strokePathRef}
      d="M0 0.999023C0 0.999023 506.401 0.999023 551.95 0.999023C597.5 0.999023 630 40.999 630 78.999C630 116.999 630 69.999 630 120.999C630 171.999 675 212.999 724 212.999C773 212.999 1440 212.999 1440 212.999"
      stroke="#594CE9"
      strokeWidth="2"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1}
    />
  </svg>
);

export const PrefooterRhythmGraphic: React.FC = () => (
  <svg
    width="342"
    height="16"
    viewBox="0 0 342 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full md:w-[23.75vw] h-auto text-[#594CE9] overflow-visible"
    aria-hidden="true"
  >
    <rect width="8" height="16" fill="currentColor" />
    <rect x="10" width="8" height="16" fill="currentColor" />
    <rect x="20" width="8" height="16" fill="currentColor" />
    <rect x="117" width="8" height="16" fill="currentColor" />
    <circle cx="131" cy="12" r="4" fill="currentColor" />
    <circle cx="338" cy="12" r="4" fill="currentColor" />
  </svg>
);

export interface FooterAsymptoteRefs {
  vLineRef: React.RefObject<SVGPathElement | null>;
  hLineRef: React.RefObject<SVGPathElement | null>;
  curveTopRef: React.RefObject<SVGPathElement | null>;
  curveBottomRef: React.RefObject<SVGPathElement | null>;
  dot378Ref: React.RefObject<SVGCircleElement | null>;
  dot261Ref: React.RefObject<SVGCircleElement | null>;
  dot145Ref: React.RefObject<SVGCircleElement | null>;
  mobileHRef: React.RefObject<SVGPathElement | null>;
  mobileVRef: React.RefObject<SVGPathElement | null>;
  mobileC1Ref: React.RefObject<SVGPathElement | null>;
  mobileC2Ref: React.RefObject<SVGPathElement | null>;
}

export const FooterAsymptoteSvg: React.FC<{
  traceRefs?: FooterAsymptoteRefs;
}> = ({ traceRefs }) => {
  return (
    <>
      <svg
        width="1440"
        height="710"
        viewBox="0 0 1440 710"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none hidden md:block absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g className="text-[#D2D2DC]">
          <path d="M1065 0V710" stroke="currentColor" strokeWidth="2" />
          <path d="M0 324H1440" stroke="currentColor" strokeWidth="2" />
          <path
            d="M786.5 324C991 316.5 1056 251.5 1065 78"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M1343.5 324C1139 331.5 1074 396.5 1065 570"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="145" cy="324" r="4" fill="currentColor" />
          <circle cx="261" cy="324" r="4" fill="currentColor" />
          <circle cx="378" cy="324" r="4" fill="currentColor" />
        </g>
        <g className="text-[#594CE9]">
          <path
            ref={traceRefs?.vLineRef}
            d="M1065 0V710"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.hLineRef}
            d="M1440 324H0"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.curveTopRef}
            d="M786.5 324C991 316.5 1056 251.5 1065 78"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.curveBottomRef}
            d="M1343.5 324C1139 331.5 1074 396.5 1065 570"
            stroke="currentColor"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <circle
            ref={traceRefs?.dot378Ref}
            cx="378"
            cy="324"
            r="4"
            fill="currentColor"
            style={{ opacity: 0, transition: "opacity 0.25s ease" }}
          />
          <circle
            ref={traceRefs?.dot261Ref}
            cx="261"
            cy="324"
            r="4"
            fill="currentColor"
            style={{ opacity: 0, transition: "opacity 0.25s ease" }}
          />
          <circle
            ref={traceRefs?.dot145Ref}
            cx="145"
            cy="324"
            r="4"
            fill="currentColor"
            style={{ opacity: 0, transition: "opacity 0.25s ease" }}
          />
        </g>
      </svg>

      {/* Mobile exact asymptote */}
      <svg
        width="519"
        height="562"
        viewBox="0 0 519 562"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none block md:hidden absolute inset-0 left-[10vw] h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <g className="text-[#D2D2DC]">
          <path d="M0 147.741H518" stroke="currentColor" strokeWidth="1.5" />
          <path d="M334 1L334 689" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M149.639 148.37C189.674 146.951 253.928 139.878 288.216 110.694C321.221 82.5809 330.989 33.5005 333.711 1.241"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M518.674 148.234C478.639 149.653 414.385 156.726 380.097 185.91C347.092 214.022 337.325 263.103 334.602 295.362"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </g>
        <g className="text-[#594CE9]">
          <path
            ref={traceRefs?.mobileHRef}
            d="M518 147.741H0"
            stroke="currentColor"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.mobileVRef}
            d="M334 1L334 689"
            stroke="currentColor"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.mobileC1Ref}
            d="M149.639 148.37C189.674 146.951 253.928 139.878 288.216 110.694C321.221 82.5809 330.989 33.5005 333.711 1.241"
            stroke="currentColor"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
          <path
            ref={traceRefs?.mobileC2Ref}
            d="M518.674 148.234C478.639 149.653 414.385 156.726 380.097 185.91C347.092 214.022 337.325 263.103 334.602 295.362"
            stroke="currentColor"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
          />
        </g>
      </svg>
    </>
  );
};
