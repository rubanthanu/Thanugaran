import Image from "next/image";

// Clip in the original photo's 1254px coordinate space so every crop scales with it.
const outline = `M4 1254V1234
  C17 1123 82 951 145 900 C182 873 286 837 373 792
  L442 758 Q459 697 475 675 L469 635 Q451 592 445 541
  Q413 545 405 507 Q395 466 401 436 Q405 420 422 434
  L415 401 Q410 379 409 362 Q397 340 403 317
  Q391 288 429 251 L456 207 Q478 178 504 173 L546 152
  Q567 140 602 135 Q635 126 671 153 L720 171
  Q757 191 779 226 Q804 251 810 278
  Q829 305 820 331 L816 353 Q821 396 790 449
  Q805 424 810 446 Q818 465 801 500 Q796 530 775 537
  L766 535 Q754 594 736 628 L724 675
  Q739 684 743 708 L765 767 Q844 803 923 834
  L1020 864 Q1088 884 1124 940 Q1159 991 1183 1086
  L1226 1254Z`;

// Preserve dark hair tones and remove the pale studio backdrop from fine strands.
const hairTones = "0 .125 .25 .25 .15 .08 .07 .07 .07";

export function Portrait() {
  return (
    <div className="portrait">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="portrait-cut" clipPathUnits="objectBoundingBox">
            <path transform={`scale(${1 / 1254})`} d={outline} />
          </clipPath>
          <filter id="hair-matte" colorInterpolationFilters="sRGB">
            {/* The input is grayscale. Fade from opaque at 38% gray to clear at 78%. */}
            <feColorMatrix values="1 0 0 0 0
                                   0 1 0 0 0
                                   0 0 1 0 0
                                  -2.5 0 0 0 1.94" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues={hairTones} />
              <feFuncG type="table" tableValues={hairTones} />
              <feFuncB type="table" tableValues={hairTones} />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div className="sun" />
      <div className="hair" aria-hidden="true" />
      <Image className="person" src="/thanugaran.jpg" width={1254} height={1254} alt="Thanaruban Thanugaran" unoptimized preload />
      <span className="lettering" aria-hidden="true">Thanugaran</span>
    </div>
  );
}
