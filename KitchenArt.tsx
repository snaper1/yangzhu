export function Tea() {
  return (
    <svg viewBox="0 0 340 214" className="tea" aria-hidden>
      <ellipse cx="166" cy="177" rx="149" ry="22" fill="#082d28" opacity=".5" />
      <g stroke="#d5aa64" strokeWidth="1.4" fill="none">
        <circle cx="163" cy="109" r="103" strokeDasharray="3 5" />
        <circle cx="163" cy="109" r="98" />
        <path d="M14 120Q68 105 85 37M24 116Q22 82 50 70Q52 96 24 116M60 81Q51 54 70 30Q79 52 60 81M66 76Q83 50 110 55Q91 76 66 76M264 119Q290 108 318 34M290 92Q273 75 285 51Q301 65 290 92M299 80Q316 54 335 57Q323 81 299 80" />
      </g>
      <g stroke="#75402a" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M45 95v45c0 62 219 62 219 0V95Z" fill="#d28b43" />
        <path
          d="M45 106c0 59 219 59 219 0v26c0 63-219 63-219 0Z"
          fill="#f6bf69"
        />
        <path
          d="M67 135v26M85 142v26M203 148v25M217 145v25"
          strokeWidth="1.3"
        />
        <ellipse cx="154.5" cy="96" rx="110" ry="48" fill="#ffdb8f" />
        <ellipse cx="154.5" cy="97" rx="99" ry="39" fill="#9d5b30" />
        <ellipse cx="154.5" cy="104" rx="93" ry="30" fill="#547634" />
        {[
          [75, 48],
          [145, 42],
          [111, 77],
        ].map(([x, y]) => (
          <g key={x} transform={"translate(" + x + " " + y + ")"}>
            <path
              fill="#ffefce"
              d="M2 42Q-4 18 23 11L31 5 40 10Q63 9 70 33Q78 58 38 58Q7 58 2 42Z"
            />
            <path
              d="M12 40Q8 24 27 13M22 38Q17 25 31 12M34 34L35 12M49 36Q50 22 40 13M61 37Q60 24 48 16"
              stroke="#d79c61"
              fill="none"
            />
            <ellipse
              cx="33"
              cy="10"
              rx="8"
              ry="4"
              fill="#e88544"
              stroke="none"
            />
          </g>
        ))}
      </g>
      <g stroke="#185042" strokeWidth="3">
        <ellipse cx="258" cy="179" rx="63" ry="21" fill="#c4e0c5" />
        <ellipse cx="258" cy="176" rx="52" ry="14" fill="#eff7db" />
        <path d="M208 132Q214 190 258 187Q298 187 308 132Z" fill="#fff7de" />
        <path
          d="M212 145Q258 169 304 145L301 153Q263 177 215 153Z"
          fill="#3e8564"
        />
        <ellipse cx="258" cy="132" rx="50" ry="16" fill="#e5f1d6" />
        <ellipse
          cx="258"
          cy="134"
          rx="42"
          ry="11"
          stroke="none"
          fill="#d18a29"
        />
        <path d="M241 135Q255 124 269 131" stroke="#ffe8a3" fill="none" />
      </g>
      <path
        d="M138 43C120 25 158 29 142 13M173 34Q163 27 175 17M252 107Q239 94 255 78"
        stroke="#f9e9c7"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Noodles() {
  return (
    <svg className="noodles" viewBox="0 0 310 201" aria-hidden>
      <ellipse cx="154" cy="184" rx="112" ry="10" fill="#f2d6b8" />
      <g
        stroke="#512b22"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g stroke="#e64a32" fill="none">
          <path d="M41 72l-15-9M53 56l-6-17M252 71l18-11M262 86l20-2M84 44q-13-10-3-18M104 33q-9-12 1-19" />
        </g>
        <path
          d="M53 102Q34 94 36 120Q39 140 61 135M251 103q27-8 23 17-2 17-24 15"
          fill="#f48c63"
        />
        <ellipse cx="154" cy="101" rx="105" ry="36" fill="#ffead0" />
        <ellipse cx="154" cy="107" rx="96" ry="29" fill="#db5d35" />
        <g fill="#ffcd64">
          <path d="M123 115Q104 85 144 67Q157 61 156 28L200 29Q207 52 184 78Q165 87 195 114Z" />
          {[0, 9, 18, 27].map((i) => (
            <path
              key={i}
              d={"M" + (163 + i) + " 34q1 25-22 44t-4 32"}
              strokeWidth="2"
              fill="none"
            />
          ))}
        </g>
        <path
          d="M143 26L289 5l1 6-148 20ZM145 34l147-11v6L145 39Z"
          fill="#733b24"
        />
        <path
          d="M64 105q-14-31 13-31 18-22 32 1 28 0 14 31M197 111q-21-19 2-26 17-29 29-4 25 0 13 28"
          fill="#80ae61"
        />
        <ellipse
          cx="110"
          cy="96"
          rx="32"
          ry="24"
          fill="#fffaf0"
          transform="rotate(-15 110 96)"
        />
        <circle cx="109" cy="94" r="13" fill="#ffb434" stroke="none" />
        <path d="M121 169v14q34 13 67 0v-14Z" fill="#fff1d0" />
        <path
          d="M49 100Q154 127 259 100Q244 179 154 179Q66 179 49 100Z"
          fill="#e94532"
        />
        <path
          d="M55 114Q154 136 253 114"
          stroke="#fff1d0"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M120 138v7M188 138v7M143 146q11 15 22 0"
          strokeWidth="6"
          fill="none"
        />
        <path d="M100 143l7 3m94 0 8-3" stroke="#ffaf8c" strokeWidth="7" />
      </g>
    </svg>
  );
}
export function Porcelain() {
  return (
    <svg className="porcelain" viewBox="0 0 480 268" aria-hidden>
      <defs>
        <linearGradient id="china">
          <stop stopColor="#a6a7aa" />
          <stop offset=".1" stopColor="#f7f7fa" />
          <stop offset=".28" stopColor="#fff" />
          <stop offset=".65" stopColor="#f5f5f7" />
          <stop offset=".91" stopColor="#c4c7d0" />
          <stop offset="1" stopColor="#f0f0f3" />
        </linearGradient>
        <linearGradient id="base" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset=".85" stopColor="#686a73" stopOpacity=".25" />
          <stop offset="1" stopColor="#414452" stopOpacity=".46" />
        </linearGradient>
        <radialGradient id="inside">
          <stop stopColor="#fafbff" />
          <stop offset=".7" stopColor="#ebecf1" />
          <stop offset="1" stopColor="#b8bbc5" />
        </radialGradient>
        <radialGradient id="rimshadow">
          <stop stopColor="#121428" stopOpacity=".38" />
          <stop offset="1" stopColor="#777783" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wood" x2="0" y2="1">
          <stop stopColor="#3d1808" />
          <stop offset=".35" stopColor="#d9985a" />
          <stop offset=".75" stopColor="#774024" />
          <stop offset="1" stopColor="#382113" />
        </linearGradient>
        <path id="bowl" d="M78 102C92 250 354 283 402 102Q239 123 78 102Z" />
      </defs>
      <ellipse cx="242" cy="239" rx="178" ry="22" fill="url(#rimshadow)" />
      <ellipse cx="240" cy="235" rx="86" ry="12" fill="url(#rimshadow)" />
      <path d="M176 202L181 233Q240 245 299 233L304 202" fill="url(#china)" />
      <path
        d="M176 202L181 229Q240 240 299 229L304 202"
        fill="url(#rimshadow)"
      />
      <use href="#bowl" fill="url(#china)" />
      <use href="#bowl" fill="url(#base)" />
      <ellipse
        cx="240"
        cy="102"
        rx="162"
        ry="15"
        fill="url(#inside)"
        stroke="#fff"
        strokeWidth="3"
      />
      <path
        d="M80 107Q236 134 399 107"
        stroke="#fff"
        strokeWidth="2"
        fill="none"
      />
      <g transform="rotate(-10 244 84)">
        <path
          d="M42 75L438 70Q443 76 438 82L42 80Q36 78 42 75"
          fill="url(#wood)"
        />
        <path
          d="M34 84L428 84Q433 90 428 96L34 89Q28 86 34 84"
          fill="url(#wood)"
        />
        <path
          d="M390 71v11m5-11v11m-15 2v11m5-11v11"
          stroke="#ecd3a4"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
