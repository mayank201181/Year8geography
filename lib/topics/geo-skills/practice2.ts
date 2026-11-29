// The Geographer's Toolkit — Written Papers 3 and 4 (extended exam-style written questions).
// Paper 3: map-reading explanations, climate/traffic graph analysis, scale comparisons and CLOCC.
// Paper 4: map precision, global coordinates & time zones, fieldwork verification and choropleth evaluation.
import type { Paper } from "../../types.ts";

const MAP_A = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map A: grid map extract with eastings 40 to 45 and northings 16 to 20, showing a church, school, post office, campsite, railway station, spot height 142 m, lake, river, woodland, a main road, a minor road and a railway"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><rect x="50" y="20" width="320" height="256" fill="#f7fee7" stroke="none"/><rect x="306" y="20" width="64" height="64" fill="#bbf7d0"/><circle cx="313.7" cy="27.7" r="3" fill="#22c55e"/><circle cx="313.7" cy="43.7" r="3" fill="#22c55e"/><circle cx="313.7" cy="59.7" r="3" fill="#22c55e"/><circle cx="313.7" cy="75.7" r="3" fill="#22c55e"/><circle cx="329.7" cy="27.7" r="3" fill="#22c55e"/><circle cx="329.7" cy="43.7" r="3" fill="#22c55e"/><circle cx="329.7" cy="59.7" r="3" fill="#22c55e"/><circle cx="329.7" cy="75.7" r="3" fill="#22c55e"/><circle cx="345.7" cy="27.7" r="3" fill="#22c55e"/><circle cx="345.7" cy="43.7" r="3" fill="#22c55e"/><circle cx="345.7" cy="59.7" r="3" fill="#22c55e"/><circle cx="345.7" cy="75.7" r="3" fill="#22c55e"/><circle cx="361.7" cy="27.7" r="3" fill="#22c55e"/><circle cx="361.7" cy="43.7" r="3" fill="#22c55e"/><circle cx="361.7" cy="59.7" r="3" fill="#22c55e"/><circle cx="361.7" cy="75.7" r="3" fill="#22c55e"/><ellipse cx="82" cy="186.4" rx="22.4" ry="19.2" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/><polyline points="104.4,186.4 152.4,173.6 197.2,180 235.6,164 293.2,170.4 370,157.6" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/><line x1="50" y1="218.4" x2="370" y2="218.4" stroke="#1f2937" stroke-width="3"/><line x1="50" y1="128.8" x2="370" y2="128.8" stroke="#334155" stroke-width="6"/><line x1="50" y1="128.8" x2="370" y2="128.8" stroke="#fde047" stroke-width="4"/><line x1="197.2" y1="20" x2="197.2" y2="276" stroke="#334155" stroke-width="7"/><line x1="197.2" y1="20" x2="197.2" y2="276" stroke="#f97316" stroke-width="5"/><path d="M190.2 174h14M190.2 186h14" stroke="#1f2937" stroke-width="2"/><circle cx="133.2" cy="128.8" r="6" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><path d="M133.2 124.8v8M129.2 128.8h8" stroke="#1f2937" stroke-width="1.5"/><path d="M331.6 122.8L337.6 132.8H325.6Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/><circle cx="222.8" cy="218.4" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/><rect x="262.6" y="187.8" width="10" height="10" fill="#1e3a8a"/><rect x="262.6" y="53.4" width="10" height="10" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5"/><path d="M75.6 39.6L80.6 48.6H70.6Z" fill="#1d4ed8"/><circle cx="75.6" cy="45.6" r="1.5" fill="#ffffff"/><text x="82.6" y="48.6" font-size="11" font-family="sans-serif" fill="#1f2937">142</text><line x1="50" y1="20" x2="50" y2="276" stroke="#64748b" stroke-width="1"/><text x="50" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">40</text><line x1="114" y1="20" x2="114" y2="276" stroke="#64748b" stroke-width="1"/><text x="114" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">41</text><line x1="178" y1="20" x2="178" y2="276" stroke="#64748b" stroke-width="1"/><text x="178" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">42</text><line x1="242" y1="20" x2="242" y2="276" stroke="#64748b" stroke-width="1"/><text x="242" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">43</text><line x1="306" y1="20" x2="306" y2="276" stroke="#64748b" stroke-width="1"/><text x="306" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">44</text><line x1="370" y1="20" x2="370" y2="276" stroke="#64748b" stroke-width="1"/><text x="370" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">45</text><line x1="50" y1="276" x2="370" y2="276" stroke="#64748b" stroke-width="1"/><text x="42" y="280" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">16</text><line x1="50" y1="212" x2="370" y2="212" stroke="#64748b" stroke-width="1"/><text x="42" y="216" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">17</text><line x1="50" y1="148" x2="370" y2="148" stroke="#64748b" stroke-width="1"/><text x="42" y="152" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">18</text><line x1="50" y1="84" x2="370" y2="84" stroke="#64748b" stroke-width="1"/><text x="42" y="88" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">19</text><line x1="50" y1="20" x2="370" y2="20" stroke="#64748b" stroke-width="1"/><text x="42" y="24" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">20</text><path d="M56.4 276v-3M62.8 276v-3M69.2 276v-3M75.6 276v-3M82 276v-6M88.4 276v-3M94.8 276v-3M101.2 276v-3M107.6 276v-3M120.4 276v-3M126.8 276v-3M133.2 276v-3M139.6 276v-3M146 276v-6M152.4 276v-3M158.8 276v-3M165.2 276v-3M171.6 276v-3M184.4 276v-3M190.8 276v-3M197.2 276v-3M203.6 276v-3M210 276v-6M216.4 276v-3M222.8 276v-3M229.2 276v-3M235.6 276v-3M248.4 276v-3M254.8 276v-3M261.2 276v-3M267.6 276v-3M274 276v-6M280.4 276v-3M286.8 276v-3M293.2 276v-3M299.6 276v-3M312.4 276v-3M318.8 276v-3M325.2 276v-3M331.6 276v-3M338 276v-6M344.4 276v-3M350.8 276v-3M357.2 276v-3M363.6 276v-3M50 269.6h3M50 263.2h3M50 256.8h3M50 250.4h3M50 244h6M50 237.6h3M50 231.2h3M50 224.8h3M50 218.4h3M50 205.6h3M50 199.2h3M50 192.8h3M50 186.4h3M50 180h6M50 173.6h3M50 167.2h3M50 160.8h3M50 154.4h3M50 141.6h3M50 135.2h3M50 128.8h3M50 122.4h3M50 116h6M50 109.6h3M50 103.2h3M50 96.8h3M50 90.4h3M50 77.6h3M50 71.2h3M50 64.8h3M50 58.4h3M50 52h6M50 45.6h3M50 39.2h3M50 32.8h3M50 26.4h3" stroke="#334155" stroke-width="1" fill="none"/><rect x="50" y="20" width="320" height="256" fill="none" stroke="#1f2937" stroke-width="1.5"/><rect x="378" y="20" width="98" height="256" fill="#ffffff" stroke="#334155"/><path d="M427 30l6 14h-12z" fill="#1f2937"/><text x="427" y="56" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">N</text><circle cx="390" cy="72" r="6" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><path d="M390 68v8M386 72h8" stroke="#1f2937" stroke-width="1.5"/><text x="402" y="76" font-family="sans-serif" fill="#1f2937" font-size="11">Church</text><rect x="385" y="85" width="10" height="10" fill="#1e3a8a"/><text x="402" y="94" font-family="sans-serif" fill="#1f2937" font-size="11">School</text><rect x="385" y="103" width="10" height="10" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5"/><text x="402" y="112" font-family="sans-serif" fill="#1f2937" font-size="11">Post office</text><path d="M390 120L396 130H384Z" fill="#16a34a" stroke="#14532d" stroke-width="1"/><text x="402" y="130" font-family="sans-serif" fill="#1f2937" font-size="11">Campsite</text><circle cx="390" cy="144" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/><text x="402" y="148" font-family="sans-serif" fill="#1f2937" font-size="11">Station</text><path d="M390 157L395 166H385Z" fill="#1d4ed8"/><circle cx="390" cy="163" r="1.5" fill="#ffffff"/><text x="402" y="166" font-family="sans-serif" fill="#1f2937" font-size="11">Spot height</text><line x1="384" y1="180" x2="396" y2="180" stroke="#1f2937" stroke-width="3"/><text x="402" y="184" font-family="sans-serif" fill="#1f2937" font-size="11">Railway</text><line x1="384" y1="198" x2="396" y2="198" stroke="#f97316" stroke-width="5"/><text x="402" y="202" font-family="sans-serif" fill="#1f2937" font-size="11">Main road</text><line x1="384" y1="216" x2="396" y2="216" stroke="#334155" stroke-width="6"/><line x1="384" y1="216" x2="396" y2="216" stroke="#fde047" stroke-width="4"/><text x="402" y="220" font-family="sans-serif" fill="#1f2937" font-size="11">Minor road</text><line x1="384" y1="234" x2="396" y2="234" stroke="#0284c7" stroke-width="3"/><text x="402" y="238" font-family="sans-serif" fill="#1f2937" font-size="11">River</text><rect x="384" y="246" width="12" height="10" fill="#bbf7d0"/><circle cx="390" cy="251" r="3" fill="#22c55e"/><text x="402" y="255" font-family="sans-serif" fill="#1f2937" font-size="11">Woodland</text><ellipse cx="390" cy="268" rx="6" ry="5" fill="#bae6fd" stroke="#0284c7"/><text x="402" y="272" font-family="sans-serif" fill="#1f2937" font-size="11">Lake</text><text x="50" y="312" font-family="sans-serif" fill="#1f2937" font-size="11">Map A: 1 grid square = 1 km. Small ticks mark tenths of a square.</text></svg>`;

const MAP_B = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map B: coastal grid map extract with eastings 25 to 30 and northings 61 to 65, showing sea to the east, a headland with a lighthouse, a bay with a beach, a river, a village with a church, a car park, a youth hostel, a viewpoint, a spot height of 112 m and a road"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><rect x="50" y="20" width="320" height="256" fill="#f7fee7" stroke="none"/><polygon points="293.2,20 286.8,64.8 299.6,80.8 331.6,84 354,96.8 357.2,116 338,132 306,138.4 274,154.4 254.8,186.4 251.6,218.4 264.4,250.4 280.4,276 370,276 370,20" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/><polygon points="274,154.4 254.8,186.4 251.6,218.4 264.4,250.4 245.2,250.4 242,218.4 245.2,186.4 264.4,154.4" fill="#fde68a" stroke="#ca8a04" stroke-width="1"/><rect x="114" y="218.4" width="57.6" height="44.8" fill="#e5e7eb" stroke="#64748b"/><polyline points="50,103.2 101.2,116 165.2,109.6 216.4,122.4 261.2,141.6 290,144.8" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/><polyline points="50,212 171.6,212 216.4,154.4 222.8,20" fill="none" stroke="#334155" stroke-width="6" stroke-linejoin="round"/><polyline points="50,212 171.6,212 216.4,154.4 222.8,20" fill="none" stroke="#fde047" stroke-width="4" stroke-linejoin="round"/><path d="M212 116.4h14M212 128.4h14" stroke="#1f2937" stroke-width="2"/><circle cx="139.6" cy="231.2" r="6" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><path d="M139.6 227.2v8M135.6 231.2h8" stroke="#1f2937" stroke-width="1.5"/><path d="M139.6 58.8L145.6 68.8H133.6Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/><rect x="210.4" y="148.4" width="12" height="12" fill="#2563eb"/><text x="216.4" y="158.4" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">P</text><circle cx="274" cy="45.6" r="3.5" fill="#f59e0b" stroke="#1f2937" stroke-width="1"/><path d="M274 40.6v-3M274 50.6v3M269 45.6h-3M279 45.6h3" stroke="#1f2937" stroke-width="1.2"/><polygon points="338,103.6 339.6,107.4 343.7,107.7 340.6,110.4 341.5,114.5 338,112.3 334.5,114.5 335.4,110.4 332.3,107.7 336.4,107.4" fill="#facc15" stroke="#1f2937" stroke-width="1"/><circle cx="88.4" cy="52" r="2" fill="#1f2937"/><text x="93.4" y="56" font-size="11" font-family="sans-serif" fill="#1f2937">112</text><text x="325.2" y="199.2" font-size="11" font-family="sans-serif" font-style="italic" fill="#0369a1" text-anchor="middle">Sea</text><line x1="50" y1="20" x2="50" y2="276" stroke="#64748b" stroke-width="1"/><text x="50" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">25</text><line x1="114" y1="20" x2="114" y2="276" stroke="#64748b" stroke-width="1"/><text x="114" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">26</text><line x1="178" y1="20" x2="178" y2="276" stroke="#64748b" stroke-width="1"/><text x="178" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">27</text><line x1="242" y1="20" x2="242" y2="276" stroke="#64748b" stroke-width="1"/><text x="242" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">28</text><line x1="306" y1="20" x2="306" y2="276" stroke="#64748b" stroke-width="1"/><text x="306" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">29</text><line x1="370" y1="20" x2="370" y2="276" stroke="#64748b" stroke-width="1"/><text x="370" y="292" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">30</text><line x1="50" y1="276" x2="370" y2="276" stroke="#64748b" stroke-width="1"/><text x="42" y="280" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">61</text><line x1="50" y1="212" x2="370" y2="212" stroke="#64748b" stroke-width="1"/><text x="42" y="216" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">62</text><line x1="50" y1="148" x2="370" y2="148" stroke="#64748b" stroke-width="1"/><text x="42" y="152" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">63</text><line x1="50" y1="84" x2="370" y2="84" stroke="#64748b" stroke-width="1"/><text x="42" y="88" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">64</text><line x1="50" y1="20" x2="370" y2="20" stroke="#64748b" stroke-width="1"/><text x="42" y="24" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-weight="bold">65</text><path d="M56.4 276v-3M62.8 276v-3M69.2 276v-3M75.6 276v-3M82 276v-6M88.4 276v-3M94.8 276v-3M101.2 276v-3M107.6 276v-3M120.4 276v-3M126.8 276v-3M133.2 276v-3M139.6 276v-3M146 276v-6M152.4 276v-3M158.8 276v-3M165.2 276v-3M171.6 276v-3M184.4 276v-3M190.8 276v-3M197.2 276v-3M203.6 276v-3M210 276v-6M216.4 276v-3M222.8 276v-3M229.2 276v-3M235.6 276v-3M248.4 276v-3M254.8 276v-3M261.2 276v-3M267.6 276v-3M274 276v-6M280.4 276v-3M286.8 276v-3M293.2 276v-3M299.6 276v-3M312.4 276v-3M318.8 276v-3M325.2 276v-3M331.6 276v-3M338 276v-6M344.4 276v-3M350.8 276v-3M357.2 276v-3M363.6 276v-3M50 269.6h3M50 263.2h3M50 256.8h3M50 250.4h3M50 244h6M50 237.6h3M50 231.2h3M50 224.8h3M50 218.4h3M50 205.6h3M50 199.2h3M50 192.8h3M50 186.4h3M50 180h6M50 173.6h3M50 167.2h3M50 160.8h3M50 154.4h3M50 141.6h3M50 135.2h3M50 128.8h3M50 122.4h3M50 116h6M50 109.6h3M50 103.2h3M50 96.8h3M50 90.4h3M50 77.6h3M50 71.2h3M50 64.8h3M50 58.4h3M50 52h6M50 45.6h3M50 39.2h3M50 32.8h3M50 26.4h3" stroke="#334155" stroke-width="1" fill="none"/><rect x="50" y="20" width="320" height="256" fill="none" stroke="#1f2937" stroke-width="1.5"/><rect x="378" y="20" width="98" height="256" fill="#ffffff" stroke="#334155"/><path d="M427 30l6 14h-12z" fill="#1f2937"/><text x="427" y="56" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold">N</text><circle cx="390" cy="74" r="6" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><path d="M390 70v8M386 74h8" stroke="#1f2937" stroke-width="1.5"/><text x="402" y="78" font-size="11" font-family="sans-serif" fill="#1f2937">Church</text><path d="M390 88L396 98H384Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/><text x="402" y="98" font-size="11" font-family="sans-serif" fill="#1f2937">Youth hostel</text><rect x="384" y="108" width="12" height="12" fill="#2563eb"/><text x="390" y="118" font-size="10" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">P</text><text x="402" y="118" font-size="11" font-family="sans-serif" fill="#1f2937">Car park</text><circle cx="390" cy="134" r="3.5" fill="#f59e0b" stroke="#1f2937" stroke-width="1"/><path d="M390 129v-3M390 139v3M385 134h-3M395 134h3" stroke="#1f2937" stroke-width="1.2"/><text x="402" y="138" font-size="11" font-family="sans-serif" fill="#1f2937">Viewpoint</text><polygon points="390,148 391.6,151.8 395.7,152.1 392.6,154.8 393.5,158.9 390,156.7 386.5,158.9 387.4,154.8 384.3,152.1 388.4,151.8" fill="#facc15" stroke="#1f2937" stroke-width="1"/><text x="402" y="158" font-size="11" font-family="sans-serif" fill="#1f2937">Lighthouse</text><circle cx="390" cy="174" r="2" fill="#1f2937"/><text x="402" y="178" font-size="11" font-family="sans-serif" fill="#1f2937">Spot height</text><rect x="384" y="188" width="12" height="10" fill="#e5e7eb" stroke="#64748b"/><text x="402" y="197" font-size="11" font-family="sans-serif" fill="#1f2937">Built-up area</text><line x1="384" y1="213" x2="396" y2="213" stroke="#334155" stroke-width="6"/><line x1="384" y1="213" x2="396" y2="213" stroke="#fde047" stroke-width="4"/><text x="402" y="217" font-size="11" font-family="sans-serif" fill="#1f2937">Road</text><line x1="384" y1="232" x2="396" y2="232" stroke="#0284c7" stroke-width="3"/><text x="402" y="236" font-size="11" font-family="sans-serif" fill="#1f2937">River</text><rect x="384" y="245" width="12" height="10" fill="#fde68a" stroke="#ca8a04"/><text x="402" y="254" font-size="11" font-family="sans-serif" fill="#1f2937">Beach</text><rect x="384" y="262" width="12" height="10" fill="#bae6fd" stroke="#0369a1"/><text x="402" y="271" font-size="11" font-family="sans-serif" fill="#1f2937">Sea</text><text x="50" y="312" font-family="sans-serif" fill="#1f2937" font-size="11">Map B: scale 1:50 000. 1 grid square = 1 km. Ticks mark tenths.</text></svg>`;

const CLIMATE = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Climate graph for Town X: blue rainfall bars for each month read on the left axis from 0 to 100 mm, and a red temperature line read on the right axis from 0 to 20 degrees Celsius"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><line x1="60" y1="270" x2="420" y2="270" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="274" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">0</text><text x="425" y="274" font-size="11" font-family="sans-serif" fill="#1f2937">0</text><line x1="60" y1="247" x2="420" y2="247" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="251" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">10</text><text x="425" y="251" font-size="11" font-family="sans-serif" fill="#1f2937">2</text><line x1="60" y1="224" x2="420" y2="224" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="228" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">20</text><text x="425" y="228" font-size="11" font-family="sans-serif" fill="#1f2937">4</text><line x1="60" y1="201" x2="420" y2="201" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="205" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">30</text><text x="425" y="205" font-size="11" font-family="sans-serif" fill="#1f2937">6</text><line x1="60" y1="178" x2="420" y2="178" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="182" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">40</text><text x="425" y="182" font-size="11" font-family="sans-serif" fill="#1f2937">8</text><line x1="60" y1="155" x2="420" y2="155" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="159" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">50</text><text x="425" y="159" font-size="11" font-family="sans-serif" fill="#1f2937">10</text><line x1="60" y1="132" x2="420" y2="132" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="136" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">60</text><text x="425" y="136" font-size="11" font-family="sans-serif" fill="#1f2937">12</text><line x1="60" y1="109" x2="420" y2="109" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="113" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">70</text><text x="425" y="113" font-size="11" font-family="sans-serif" fill="#1f2937">14</text><line x1="60" y1="86" x2="420" y2="86" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="90" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">80</text><text x="425" y="90" font-size="11" font-family="sans-serif" fill="#1f2937">16</text><line x1="60" y1="63" x2="420" y2="63" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="67" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">90</text><text x="425" y="67" font-size="11" font-family="sans-serif" fill="#1f2937">18</text><line x1="60" y1="40" x2="420" y2="40" stroke="#e2e8f0" stroke-width="1"/><text x="55" y="44" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">100</text><text x="425" y="44" font-size="11" font-family="sans-serif" fill="#1f2937">20</text><rect x="64" y="86" width="22" height="184" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="75" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">J</text><rect x="94" y="132" width="22" height="138" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="105" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">F</text><rect x="124" y="143.5" width="22" height="126.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="135" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">M</text><rect x="154" y="166.5" width="22" height="103.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="165" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">A</text><rect x="184" y="155" width="22" height="115" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="195" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">M</text><rect x="214" y="143.5" width="22" height="126.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="225" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">J</text><rect x="244" y="132" width="22" height="138" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="255" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">J</text><rect x="274" y="120.5" width="22" height="149.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="285" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">A</text><rect x="304" y="109" width="22" height="161" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="315" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">S</text><rect x="334" y="74.5" width="22" height="195.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="345" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">O</text><rect x="364" y="63" width="22" height="207" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="375" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">N</text><rect x="394" y="51.5" width="22" height="218.5" fill="#60a5fa" stroke="#1e40af" stroke-width="1"/><text x="405" y="284" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">D</text><polyline points="75,247 105,235.5 135,201 165,166.5 195,120.5 225,86 255,63 285,74.5 315,109 345,155 375,201 405,235.5" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="75" cy="247" r="3" fill="#dc2626"/><circle cx="105" cy="235.5" r="3" fill="#dc2626"/><circle cx="135" cy="201" r="3" fill="#dc2626"/><circle cx="165" cy="166.5" r="3" fill="#dc2626"/><circle cx="195" cy="120.5" r="3" fill="#dc2626"/><circle cx="225" cy="86" r="3" fill="#dc2626"/><circle cx="255" cy="63" r="3" fill="#dc2626"/><circle cx="285" cy="74.5" r="3" fill="#dc2626"/><circle cx="315" cy="109" r="3" fill="#dc2626"/><circle cx="345" cy="155" r="3" fill="#dc2626"/><circle cx="375" cy="201" r="3" fill="#dc2626"/><circle cx="405" cy="235.5" r="3" fill="#dc2626"/><line x1="60" y1="270" x2="420" y2="270" stroke="#1f2937"/><line x1="60" y1="40" x2="60" y2="270" stroke="#1f2937"/><line x1="420" y1="40" x2="420" y2="270" stroke="#1f2937"/><text x="16" y="155" font-size="11" font-family="sans-serif" fill="#1e40af" text-anchor="middle" transform="rotate(-90 16 155)">Rainfall (mm)</text><text x="462" y="155" font-size="11" font-family="sans-serif" fill="#dc2626" text-anchor="middle" transform="rotate(90 462 155)">Temperature (°C)</text><text x="240" y="14" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold" font-size="12">Climate graph for Town X</text><text x="240" y="302" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">Month</text></svg>`;

const POP_LINE = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of world population in billions against year, with labelled points at 1804 (1 billion), 1927 (2), 1960 (3), 1974 (4), 1987 (5), 1999 (6), 2011 (7) and 2022 (8)"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><line x1="60" y1="270" x2="450" y2="270" stroke="#e2e8f0"/><text x="54" y="274" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">0</text><line x1="60" y1="243" x2="450" y2="243" stroke="#e2e8f0"/><text x="54" y="247" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">1</text><line x1="60" y1="216" x2="450" y2="216" stroke="#e2e8f0"/><text x="54" y="220" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">2</text><line x1="60" y1="189" x2="450" y2="189" stroke="#e2e8f0"/><text x="54" y="193" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">3</text><line x1="60" y1="162" x2="450" y2="162" stroke="#e2e8f0"/><text x="54" y="166" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">4</text><line x1="60" y1="135" x2="450" y2="135" stroke="#e2e8f0"/><text x="54" y="139" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">5</text><line x1="60" y1="108" x2="450" y2="108" stroke="#e2e8f0"/><text x="54" y="112" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">6</text><line x1="60" y1="81" x2="450" y2="81" stroke="#e2e8f0"/><text x="54" y="85" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">7</text><line x1="60" y1="54" x2="450" y2="54" stroke="#e2e8f0"/><text x="54" y="58" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">8</text><line x1="60" y1="27" x2="450" y2="27" stroke="#e2e8f0"/><text x="54" y="31" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">9</text><line x1="60" y1="270" x2="60" y2="275" stroke="#1f2937"/><text x="60" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">1800</text><line x1="125" y1="270" x2="125" y2="275" stroke="#1f2937"/><text x="125" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">1840</text><line x1="190" y1="270" x2="190" y2="275" stroke="#1f2937"/><text x="190" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">1880</text><line x1="255" y1="270" x2="255" y2="275" stroke="#1f2937"/><text x="255" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">1920</text><line x1="320" y1="270" x2="320" y2="275" stroke="#1f2937"/><text x="320" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">1960</text><line x1="385" y1="270" x2="385" y2="275" stroke="#1f2937"/><text x="385" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">2000</text><line x1="450" y1="270" x2="450" y2="275" stroke="#1f2937"/><text x="450" y="288" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">2040</text><line x1="60" y1="270" x2="450" y2="270" stroke="#1f2937"/><line x1="60" y1="27" x2="60" y2="270" stroke="#1f2937"/><polyline points="66.5,243 266.4,216 320,189 342.8,162 363.9,135 383.4,108 402.9,81 420.8,54" fill="none" stroke="#7c3aed" stroke-width="2.5"/><circle cx="66.5" cy="243" r="3.5" fill="#7c3aed"/><text x="72.5" y="235" font-family="sans-serif" fill="#1f2937" font-size="10">1804</text><circle cx="266.4" cy="216" r="3.5" fill="#7c3aed"/><text x="260.4" y="210" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">1927</text><circle cx="320" cy="189" r="3.5" fill="#7c3aed"/><text x="314" y="183" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">1960</text><circle cx="342.8" cy="162" r="3.5" fill="#7c3aed"/><text x="336.8" y="156" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">1974</text><circle cx="363.9" cy="135" r="3.5" fill="#7c3aed"/><text x="357.9" y="129" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">1987</text><circle cx="383.4" cy="108" r="3.5" fill="#7c3aed"/><text x="377.4" y="102" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">1999</text><circle cx="402.9" cy="81" r="3.5" fill="#7c3aed"/><text x="396.9" y="75" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">2011</text><circle cx="420.8" cy="54" r="3.5" fill="#7c3aed"/><text x="414.8" y="48" font-family="sans-serif" fill="#1f2937" text-anchor="end" font-size="10">2022</text><text x="16" y="150" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" transform="rotate(-90 16 150)">World population (billions)</text><text x="255" y="306" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">Year</text><text x="255" y="16" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold" font-size="12">When world population reached each billion</text></svg>`;

const CHORO = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Choropleth map of six districts: A in the north-west is darkest at 1,000 or more people per km squared, D is 500 to 999, B and E are 100 to 499, and C and F in the east are lightest at 0 to 99. The sea is to the west and mountains to the east"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><rect x="10" y="30" width="60" height="230" fill="#bae6fd"/><text x="40" y="150" font-size="12" font-family="sans-serif" fill="#0369a1" font-style="italic" text-anchor="middle" transform="rotate(-90 40 150)">Sea (west coast)</text><rect x="70" y="40" width="100" height="110" fill="#991b1b" stroke="#1f2937" stroke-width="1.5"/><text x="120" y="100" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff" text-anchor="middle">A</text><rect x="170" y="40" width="100" height="110" fill="#fca5a5" stroke="#1f2937" stroke-width="1.5"/><text x="220" y="100" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1f2937" text-anchor="middle">B</text><rect x="270" y="40" width="100" height="110" fill="#fee2e2" stroke="#1f2937" stroke-width="1.5"/><text x="320" y="100" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1f2937" text-anchor="middle">C</text><rect x="70" y="150" width="100" height="110" fill="#ef4444" stroke="#1f2937" stroke-width="1.5"/><text x="120" y="210" font-size="16" font-weight="bold" font-family="sans-serif" fill="#ffffff" text-anchor="middle">D</text><rect x="170" y="150" width="100" height="110" fill="#fca5a5" stroke="#1f2937" stroke-width="1.5"/><text x="220" y="210" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1f2937" text-anchor="middle">E</text><rect x="270" y="150" width="100" height="110" fill="#fee2e2" stroke="#1f2937" stroke-width="1.5"/><text x="320" y="210" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1f2937" text-anchor="middle">F</text><path d="M300 268l10 -12l10 12M318 268l10 -12l10 12M336 268l10 -12l10 12" stroke="#57534e" stroke-width="1.5" fill="none"/><text x="300" y="284" font-family="sans-serif" fill="#1f2937" font-size="11">Mountains in the east</text><path d="M24 25l6 -14l6 14z" fill="#1f2937"/><text x="30" y="9" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-size="10" font-weight="bold">N</text><text x="385" y="40" font-family="sans-serif" fill="#1f2937" font-weight="bold" font-size="11">People per km²</text><rect x="385" y="55" width="16" height="14" fill="#fee2e2" stroke="#1f2937"/><text x="406" y="66" font-size="11" font-family="sans-serif" fill="#1f2937">0–99</text><rect x="385" y="79" width="16" height="14" fill="#fca5a5" stroke="#1f2937"/><text x="406" y="90" font-size="11" font-family="sans-serif" fill="#1f2937">100–499</text><rect x="385" y="103" width="16" height="14" fill="#ef4444" stroke="#1f2937"/><text x="406" y="114" font-size="11" font-family="sans-serif" fill="#1f2937">500–999</text><rect x="385" y="127" width="16" height="14" fill="#991b1b" stroke="#1f2937"/><text x="406" y="138" font-size="11" font-family="sans-serif" fill="#1f2937">1,000 or more</text><text x="70" y="300" font-family="sans-serif" fill="#1f2937" font-size="12" font-weight="bold">Population density of districts A to F in a region</text></svg>`;

const BAR = `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of cars counted each hour at a junction: 45 in the hour from 08:00, 35 from 09:00, 20 from 10:00, 15 from 11:00 and 30 from 12:00"><rect x="0" y="0" width="480" height="320" fill="#ffffff"/><line x1="70" y1="270" x2="450" y2="270" stroke="#e2e8f0"/><text x="64" y="274" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">0</text><line x1="70" y1="247" x2="450" y2="247" stroke="#f1f5f9"/><text x="64" y="251" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">5</text><line x1="70" y1="224" x2="450" y2="224" stroke="#e2e8f0"/><text x="64" y="228" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">10</text><line x1="70" y1="201" x2="450" y2="201" stroke="#f1f5f9"/><text x="64" y="205" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">15</text><line x1="70" y1="178" x2="450" y2="178" stroke="#e2e8f0"/><text x="64" y="182" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">20</text><line x1="70" y1="155" x2="450" y2="155" stroke="#f1f5f9"/><text x="64" y="159" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">25</text><line x1="70" y1="132" x2="450" y2="132" stroke="#e2e8f0"/><text x="64" y="136" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">30</text><line x1="70" y1="109" x2="450" y2="109" stroke="#f1f5f9"/><text x="64" y="113" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">35</text><line x1="70" y1="86" x2="450" y2="86" stroke="#e2e8f0"/><text x="64" y="90" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">40</text><line x1="70" y1="63" x2="450" y2="63" stroke="#f1f5f9"/><text x="64" y="67" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">45</text><line x1="70" y1="40" x2="450" y2="40" stroke="#e2e8f0"/><text x="64" y="44" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end">50</text><rect x="90" y="63" width="44" height="207" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/><text x="112" y="286" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">08:00</text><rect x="162" y="109" width="44" height="161" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/><text x="184" y="286" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">09:00</text><rect x="234" y="178" width="44" height="92" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/><text x="256" y="286" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">10:00</text><rect x="306" y="201" width="44" height="69" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/><text x="328" y="286" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">11:00</text><rect x="378" y="132" width="44" height="138" fill="#c7d2fe" stroke="#3730a3" stroke-width="1.2"/><text x="400" y="286" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">12:00</text><line x1="70" y1="270" x2="450" y2="270" stroke="#1f2937"/><line x1="70" y1="35" x2="70" y2="270" stroke="#1f2937"/><text x="20" y="155" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" transform="rotate(-90 20 155)">Number of cars</text><text x="260" y="306" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle">Hour starting at</text><text x="260" y="22" font-family="sans-serif" fill="#1f2937" text-anchor="middle" font-weight="bold" font-size="12">Cars counted each hour at a school junction</text></svg>`;

const P3_PARK_TABLE = `**Resource: annual visitors to two coastal nature parks.**

| Nature park | Visitors in 2015 | Visitors in 2025 |
|---|---|---|
| Park A | 120,000 | 180,000 |
| Park B | 400,000 | 500,000 |`;

const P4_MRT_TABLE = `**Resource: 10-minute pedestrian counts moving away from a Singapore MRT station.**

| Site | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Distance from MRT (km) | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 | 1.2 |
| Pedestrians in 10 minutes | 120 | 95 | 70 | 88 | 40 | 25 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "geo-skills-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "geo-skills-p3-q01",
        question:
          "**Explain** the difference between **eastings** and **northings** on an Ordnance Survey map, including the order in which they are written in a grid reference. [2 marks]",
        marks: 2,
        modelAnswer:
          "Eastings are vertical grid lines numbered along the bottom and top of the map whose values increase eastwards, and they are always written first ('along the corridor'). Northings are horizontal grid lines numbered up the sides whose values increase northwards, and they are written second ('up the stairs').",
        markScheme: [
          {
            point: "Eastings are vertical lines numbered along the bottom/top increasing eastwards and always come first",
            keywords: ["vertical", "bottom", "first", "corridor"],
          },
          {
            point: "Northings are horizontal lines numbered up the sides increasing northwards and always come second",
            keywords: ["horizontal", "side", "second", "stairs"],
          },
        ],
        commonError:
          "Assuming northings are vertical lines because north is upwards, or writing the northing before the easting.",
        difficulty: "warmup",
        guideRef: "grid-references",
        hints: ["Think of the rule 'along the corridor, then up the stairs' and which way each set of blue lines runs."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q02",
        question:
          "**Compare** the **Equator** and the **Prime Meridian**, stating the angle in degrees and the two hemispheres each line divides. [2 marks]",
        marks: 2,
        modelAnswer:
          "Both lines are marked 0°, but the Equator is 0° latitude running east–west to separate the Northern and Southern Hemispheres. By contrast, the Prime Meridian is 0° longitude running pole to pole through Greenwich to split the Eastern and Western Hemispheres.",
        markScheme: [
          {
            point: "Equator is 0° latitude (east–west) dividing the Northern and Southern Hemispheres",
            keywords: ["0° latitude", "latitude", "northern", "southern"],
          },
          {
            point: "Prime Meridian is 0° longitude (north–south / Greenwich) dividing the Eastern and Western Hemispheres",
            keywords: ["0° longitude", "longitude", "greenwich", "eastern", "western"],
          },
        ],
        commonError:
          "Treating both 0° lines as the same type of line or forgetting to name the two hemispheres each divides.",
        difficulty: "warmup",
        guideRef: "latitude-longitude",
        hints: ["Name which line is 0° latitude and which is 0° longitude, then pair each with its hemispheres."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q03",
        question:
          "**Explain** step by step how to measure a **winding road** on a **1:50 000** Ordnance Survey map using the **paper-edge method**, and how to convert your measurement into kilometres. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, place the straight edge of a piece of paper at the start of the road, mark the starting point, and line the edge along the first straight section to mark the first bend. Next, hold your pencil tip on that mark and pivot the paper at every bend, marking each straight stretch until you reach the finish. Finally, measure the total marked strip in centimetres with a ruler and divide by 2 (or multiply by 0.5), because on a 1:50 000 map 2 cm equals 1 km.",
        markScheme: [
          {
            point: "Marks the start on a paper edge and aligns it along the first straight section to the first bend",
            keywords: ["start", "first straight", "stretch", "mark"],
          },
          {
            point: "Pivots the paper at each bend and marks successive straight sections to the end",
            keywords: ["pivot", "turn", "bend", "rotate", "finish"],
          },
          {
            point: "Measures the total length in cm and divides by 2 / multiplies by 0.5 km (since 2 cm = 1 km at 1:50 000)",
            keywords: ["divide by 2", "0.5", "2 cm", "500 m", "100,000"],
          },
        ],
        commonError:
          "Measuring a curved road directly with a straight ruler, or dividing centimetres by 4 (the 1:25 000 rule) instead of 2.",
        difficulty: "core",
        guideRef: "scale-distance",
        hints: [
          "Break the method into three stages: starting the first stretch, handling bends, and converting the final strip.",
          "Check how many centimetres equal 1 km on a 1:50 000 map.",
        ],
        strategy: "Work it out from the map",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q04",
        question:
          "Use the climate graph for Town X. **Describe** the pattern of **monthly rainfall** through the year, quoting figures with units. [3 marks]",
        diagram: CLIMATE,
        marks: 3,
        modelAnswer:
          "Rain falls in every month at Town X, decreasing from winter into spring before rising steadily through summer and autumn to a winter peak. April is the driest month with 45 mm of rainfall, while December is the wettest at 95 mm. This gives a monthly rainfall range of 50 mm across the year (with a total annual rainfall of 810 mm).",
        markScheme: [
          {
            point: "Overall trend: rain falls all year, dropping to a spring minimum then rising steadily to a winter maximum",
            keywords: ["all year", "every month", "spring", "winter", "rises", "peaks", "dips"],
          },
          {
            point: "Quotes the driest month accurately with units: April, 45 mm",
            keywords: ["april", "45 mm", "45"],
          },
          {
            point: "Quotes the wettest month accurately with units (December, 95 mm) and/or manipulates data (range 50 mm / total 810 mm)",
            keywords: ["december", "95 mm", "95", "50 mm", "810"],
          },
        ],
        commonError:
          "Reading temperature (°C) from the right-hand axis instead of the blue rainfall bars on the left axis, or leaving off 'mm'.",
        difficulty: "core",
        guideRef: "graphs-and-charts",
        hints: [
          "Read the blue bars using the **left-hand** axis (mm).",
          "State the seasonal shape first, then quote both the lowest and highest months with units.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q05",
        question:
          "Look at Map A. **Describe the route** a cyclist follows along the **minor road** from the **church** to the **campsite**, including grid references, compass direction and real distance. [3 marks]",
        diagram: MAP_A,
        marks: 3,
        modelAnswer:
          "The cyclist starts at the church at six-figure grid reference 413183 and rides due east along the straight yellow minor road (northing 18.3). They pass the main-road crossroads at 423183 before reaching the campsite at 444183. Because each grid square is 1 km wide, moving from easting 41.3 to 44.4 gives a real distance of 3.1 km.",
        markScheme: [
          {
            point: "Gives accurate six-figure references for the start and finish (church 413183, campsite 444183)",
            keywords: ["413183", "444183"],
          },
          {
            point: "States the correct compass direction (due east / east) and/or mentions crossing the main road at 423183",
            keywords: ["due east", "east", "423183", "crossroads"],
          },
          {
            point: "Calculates the real distance accurately from the grid squares (3.1 km)",
            keywords: ["3.1 km", "3.1", "3 km"],
          },
        ],
        commonError:
          "Giving only 4-figure references, reversing the compass direction to west, or omitting the 'km' unit.",
        difficulty: "core",
        guideRef: "grid-references",
        hints: [
          "Write the 6-figure grid reference of both the church and the campsite first.",
          "Subtract the two eastings (44.4 − 41.3) to find the distance in 1 km grid squares.",
        ],
        strategy: "Work it out from the map",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q06",
        question:
          "Using Earth's axial tilt, **explain** why the **Tropic of Cancer (23.5°N)**, **Tropic of Capricorn (23.5°S)** and the **Arctic and Antarctic Circles (66.5°N/S)** lie at those exact latitudes. [3 marks]",
        marks: 3,
        modelAnswer:
          "Earth's spin axis is tilted by about 23.5° relative to its orbit around the Sun. Because of this tilt, the latitude where the midday Sun sits directly overhead shifts throughout the year between 23.5°N and 23.5°S, which defines the two Tropics. Subtracting that tilt from each pole (90° − 23.5° = 66.5°) fixes the Polar Circles, beyond which the Sun stays above or below the horizon for at least one full 24-hour day each year.",
        markScheme: [
          {
            point: "States that Earth's axis is tilted by about 23.5° as it orbits the Sun",
            keywords: ["tilted", "23.5", "orbit", "axis"],
          },
          {
            point: "Explains the Tropics: furthest north and south where the midday Sun is directly overhead",
            keywords: ["overhead", "midday", "furthest", "direct"],
          },
          {
            point: "Explains the Polar Circles: 90° − 23.5° = 66.5°, beyond which 24-hour daylight or darkness occurs",
            keywords: ["90", "24-hour", "24 hour", "horizon", "whole day", "daylight"],
          },
        ],
        commonError:
          "Naming the latitudes without linking them to the 23.5° tilt, the overhead midday Sun, or the 90° − 23.5° = 66.5° calculation.",
        difficulty: "core",
        guideRef: "latitude-longitude",
        hints: [
          "Start with the angle of Earth's tilt — 23.5°.",
          "Connect 23.5° to where the midday Sun is overhead, then show how 90° − 23.5° creates 66.5°.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q07",
        question:
          "**Compare** an Ordnance Survey **1:25 000** (Explorer) map and a **1:50 000** (Landranger) map in terms of scale size, ground distance per centimetre, and the detail and area covered. [3 marks]",
        marks: 3,
        modelAnswer:
          "A 1:25 000 map is a larger scale than a 1:50 000 map, even though its denominator is smaller. On a 1:25 000 map 1 cm represents 250 m (0.25 km, or 4 cm per km), whereas on a 1:50 000 map 1 cm represents twice as much ground: 500 m (0.5 km, or 2 cm per km). Consequently, the 1:25 000 sheet shows finer detail such as field boundaries and footpaths, while a 1:50 000 sheet shows less detail but covers a wider area on the same size of paper.",
        markScheme: [
          {
            point: "Correctly identifies 1:25 000 as the larger scale and 1:50 000 as the smaller scale",
            keywords: ["larger scale", "smaller scale", "bigger scale", "denominator"],
          },
          {
            point: "Compares ground distance per cm: 250 m / 0.25 km (4 cm = 1 km) vs 500 m / 0.5 km (2 cm = 1 km)",
            keywords: ["250 m", "0.25", "500 m", "0.5", "4 cm", "2 cm"],
          },
          {
            point: "Contrasts detail and coverage: 1:25 000 shows more detail (field boundaries/footpaths) over a smaller area, whereas 1:50 000 covers a larger area with less detail",
            keywords: ["more detail", "footpath", "field", "smaller area", "wider area", "less ground"],
          },
        ],
        commonError:
          "Calling 1:50 000 the 'larger scale' simply because 50,000 is a bigger number than 25,000.",
        difficulty: "core",
        guideRef: "scale-distance",
        hints: [
          "Use linking words like 'whereas' and 'while' so every sentence actively compares both maps.",
          "Cover three paired points: which is larger scale, how far 1 cm represents, and detail vs ground area.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q08",
        question:
          "Use the bar chart of cars counted each hour at a school junction. **Describe** the pattern between 08:00 and 12:00 using **TEA**, and **suggest** one reason for the change in the final hour. [4 marks]",
        diagram: BAR,
        marks: 4,
        modelAnswer:
          "Traffic generally decreases steeply through the morning before rebounding sharply at midday. Cars peak at 45 in the hour starting 08:00 and drop steadily to a minimum of 15 cars in the hour starting 11:00, a fall of 30 cars. However, the hour starting 12:00 breaks the downward trend by doubling back up to 30 cars. This midday jump is likely caused by lunchtime traffic, such as parents arriving to collect younger pupils or local workers driving out for lunch.",
        markScheme: [
          {
            point: "Trend: car numbers decrease through the morning and then rise again at midday",
            keywords: ["decrease", "falls", "drops", "rebound", "rises"],
          },
          {
            point: "Evidence with paired figures: peaks at 45 cars (08:00) and falls to 15 cars (11:00) / fall of 30 cars",
            keywords: ["45", "15", "30 cars"],
          },
          {
            point: "Anomaly / break in downward pattern: jumps back up to 30 cars in the hour starting 12:00",
            keywords: ["12:00", "30", "breaks", "doubles", "anomaly"],
          },
          {
            point: "Plausible reason for the 12:00 increase (e.g. lunchtime traffic, school pick-up, deliveries)",
            keywords: ["lunch", "pick", "collect", "parents", "deliver", "workers"],
          },
        ],
        commonError:
          "Quoting no numbers from the bars, or giving reasons for the 08:00 peak when the question only asks for a reason in the final hour.",
        difficulty: "core",
        guideRef: "describing-patterns",
        hints: [
          "Follow TEA for the first three marks: Trend, Evidence (start and low figures), and the break in trend at 12:00.",
          "For the fourth mark, think about what happens around a school junction between 12:00 and 13:00.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q09",
        question:
          P3_PARK_TABLE +
          "\n\nCalculate the **raw change** and the **percentage change** in visitors for both parks between 2015 and 2025, then **explain** why percentage change gives a fairer comparison than raw change alone. [4 marks]",
        marks: 4,
        modelAnswer:
          "Park A gained 60,000 visitors (180,000 − 120,000), which is a percentage increase of 60,000 ÷ 120,000 × 100 = 50%. Park B gained 100,000 visitors (500,000 − 400,000), which is a percentage increase of 100,000 ÷ 400,000 × 100 = 25%. Although Park B added more visitors in raw numbers, Park A grew twice as fast proportionally. Percentage change is fairer because it measures growth relative to each park's starting size, allowing a smaller park and a much larger park to be compared on equal terms.",
        markScheme: [
          {
            point: "Park A: raw change +60,000 and percentage increase +50%",
            keywords: ["60,000", "60000", "50%"],
          },
          {
            point: "Park B: raw change +100,000 and percentage increase +25%",
            keywords: ["100,000", "100000", "25%"],
          },
          {
            point: "Contrasts both results: Park B gained more people overall, but Park A grew twice as fast proportionally",
            keywords: ["twice", "faster", "proportion", "more visitors"],
          },
          {
            point: "Explains why fairer: measures change relative to the starting size so small and large places can be compared fairly",
            keywords: ["starting", "relative", "original", "different size", "equal"],
          },
        ],
        commonError:
          "Dividing by the 2025 (new) visitor totals (giving 33.3% and 20%) instead of dividing by the 2015 starting totals.",
        difficulty: "challenge",
        guideRef: "graphs-and-charts",
        hints: [
          "Use % change = (new − old) ÷ old × 100 for each park separately.",
          "Compare which park added more visitors versus which park grew faster relative to its 2015 size.",
          "Think about comparing a small village with a megacity: why does starting size matter?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "geo-skills-p3-q10",
        question:
          "**Describe** the global distribution of **hot deserts** using the **CLOCC** checklist, and **explain** why using CLOCC improves a map description. [5 marks]",
        marks: 5,
        modelAnswer:
          "Hot deserts lie in two main bands roughly 15° to 30° north and south of the Equator, close to the Tropics of Cancer and Capricorn. Across the continents, the largest is the Sahara in northern Africa, alongside the Arabian, Thar and Australian deserts. Several major deserts sit along the western coasts of continents bordering oceans, such as the Atacama beside the Pacific Ocean in South America and the Namib along the Atlantic coast of south-west Africa. Using CLOCC improves a description because checking Continents, Lines of latitude, Oceans, Countries and Compass directions forces precise spatial references instead of vague comments like 'in hot areas'.",
        markScheme: [
          {
            point: "Lines of latitude: bands around 15–30° north and south of the Equator / near the Tropics",
            keywords: ["15", "30", "tropics", "equator"],
          },
          {
            point: "Continents and named deserts: Sahara in northern Africa plus others (Arabian, Thar, Australian)",
            keywords: ["sahara", "africa", "arabian", "thar", "australian"],
          },
          {
            point: "Oceans and coastal pattern: west coasts bordering named oceans (Atacama/Pacific in South America, Namib/Atlantic in south-west Africa)",
            keywords: ["pacific", "atlantic", "atacama", "namib", "west coast", "western coast"],
          },
          {
            point: "Accurate compass directions used to locate deserts (northern Africa, south-west Africa, western coasts)",
            keywords: ["northern", "south-west", "southwest", "west"],
          },
          {
            point: "Explains value of CLOCC: ensures systematic, precise spatial references rather than vague descriptions",
            keywords: ["continents", "lines of latitude", "oceans", "countries", "compass", "precise", "vague", "systematic"],
          },
        ],
        commonError:
          "Explaining why deserts are dry (high pressure / rain shadow) instead of describing where they are, or forgetting latitude and ocean references.",
        difficulty: "challenge",
        guideRef: "describing-patterns",
        hints: [
          "Tick off every letter of CLOCC: Continents, Lines of latitude, Oceans, Countries/regions, Compass directions.",
          "Include the 15–30° N/S latitude bands and named west-coast deserts such as the Atacama and Namib.",
          "Save your final sentence for explaining why CLOCC beats a vague description.",
        ],
        strategy: "CLOCC (Continents, Lines of latitude, Oceans, Countries, Compass)",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "geo-skills-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "geo-skills-p4-q01",
        question:
          "**Explain** why a **line scale** (bar scale) is more reliable than a **ratio scale** (such as 1:50 000) if a map extract is photocopied at a different size or zoomed on a screen. [2 marks]",
        marks: 2,
        modelAnswer:
          "When a map is enlarged or shrunk, centimetre lengths change so a printed ratio like 1:50 000 no longer matches reality. A drawn bar stretches or shrinks by the exact same proportion as the map itself, so measuring against it still gives the true ground distance.",
        markScheme: [
          {
            point: "Resizing changes centimetre lengths so a printed ratio scale becomes inaccurate",
            keywords: ["enlarged", "shrunk", "inaccurate", "no longer", "wrong"],
          },
          {
            point: "The line/bar scale changes in the same proportion as the map, keeping ground readings accurate",
            keywords: ["proportion", "same rate", "stretches", "true", "accurate", "still"],
          },
        ],
        commonError:
          "Saying a line scale is simply 'easier to read' without explaining what happens during enlargement or reduction.",
        difficulty: "warmup",
        guideRef: "scale-distance",
        hints: ["Imagine enlarging a map to double its printed width: does the text '1:50 000' change, or does the drawn bar change?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q02",
        question:
          "**Compare** a **choropleth map** and a **proportional symbol map**, giving one Singapore example of how each could be used. [2 marks]",
        marks: 2,
        modelAnswer:
          "A choropleth map shades whole areas according to a value (darker usually meaning higher), such as shading Singapore's planning areas by population density. By contrast, a proportional symbol map sizes individual shapes by their value, such as placing circles on MRT interchanges sized by daily passenger numbers.",
        markScheme: [
          {
            point: "Choropleth shades whole areas by value, with a valid Singapore example (e.g. planning areas by population density)",
            keywords: ["shade", "areas", "planning", "density"],
          },
          {
            point: "Proportional symbol sizes shapes/circles by value, with a valid Singapore example (e.g. circles on MRT interchanges by daily passengers)",
            keywords: ["size", "circle", "mrt", "passenger", "interchange"],
          },
        ],
        commonError:
          "Mixing up the two map types or forgetting to give a specific Singapore example for both.",
        difficulty: "warmup",
        guideRef: "graphs-and-charts",
        hints: ["Contrast shading whole areas versus sizing symbols at specific points, and include one Singapore example for each."],
        strategy: "Read the key first",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q03",
        question:
          "Look at Map A. **Explain** how to work out the **six-figure** grid reference of the **post office**, and explain why a six-figure reference is better than a four-figure reference for locating it. [3 marks]",
        diagram: MAP_A,
        marks: 3,
        modelAnswer:
          "First identify the 1 km square by its bottom-left corner: easting 43 and northing 19 (square 4319). Next divide each edge into tenths using the small tick marks — the post office sits 4 tenths east across the square and 4 tenths north up it, giving 434194. This is much better than 4319 for a single building because it narrows the search area from a 1 km × 1 km square to a 100 m × 100 m box, which is one hundred times smaller.",
        markScheme: [
          {
            point: "Finds the four-figure square by its bottom-left corner: easting 43, northing 19 (4319)",
            keywords: ["4319", "bottom-left", "easting 43", "northing 19"],
          },
          {
            point: "Estimates tenths across (4) and tenths up (4) to reach the exact six-figure reference 434194",
            keywords: ["434194", "tenths", "4 tenths"],
          },
          {
            point: "Explains precision benefit: narrows a 1 km² square to a 100 m × 100 m box (100 times smaller), ideal for a single building",
            keywords: ["100 m", "hundred times", "100 times", "building", "precise", "point"],
          },
        ],
        commonError:
          "Giving 434194 without explaining how the tenths were found, or writing 'more accurate' without stating the 100 m precision.",
        difficulty: "core",
        guideRef: "grid-references",
        hints: [
          "Start with the bottom-left corner of the post office's square.",
          "Count tenths east then tenths north, and compare the area of a 4-figure square (1 km²) with a 6-figure box (100 m × 100 m).",
        ],
        strategy: "Work it out from the map",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q04",
        question:
          "**Explain** why **1° of latitude** stays about **111 km** everywhere on Earth, whereas **1° of longitude** is about 111 km only at the Equator and shrinks to **0 km** at the poles. [3 marks]",
        marks: 3,
        modelAnswer:
          "Lines of latitude are parallel circles running east–west around the globe, so the north–south spacing between consecutive degrees stays constant at roughly 111 km from the Equator to the poles. Lines of longitude (meridians) are not parallel: they curve from pole to pole and converge until they meet at 90°N and 90°S. As you travel polewards away from the Equator, the east–west gap between neighbouring meridians narrows steadily until it reaches zero at the poles.",
        markScheme: [
          {
            point: "Lines of latitude are parallel and evenly spaced, keeping 1° north–south constant at ~111 km",
            keywords: ["parallel", "even", "constant", "east–west", "east-west"],
          },
          {
            point: "Lines of longitude (meridians) run from pole to pole and converge / meet at the poles",
            keywords: ["meridian", "converge", "meet", "pole to pole"],
          },
          {
            point: "Therefore the east–west gap between meridians narrows with higher latitude until it reaches zero at the poles",
            keywords: ["narrows", "closer", "shrinks", "zero", "smaller"],
          },
        ],
        commonError:
          "Confusing which lines run east–west versus north–south, or claiming 1° of longitude is always 111 km.",
        difficulty: "core",
        guideRef: "latitude-longitude",
        hints: [
          "Picture the rungs of a ladder (parallels) versus the segments of an orange (meridians).",
          "Explain how the gap between two meridians changes as you move from 0° towards 90°N.",
        ],
        strategy: "Sketch it",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q05",
        question:
          P4_MRT_TABLE +
          "\n\n**Suggest** two fieldwork checks — one using **primary data** and one using **secondary data** — to decide whether **Site 4 (88 pedestrians)** is a counting mistake or a real geographical feature. [3 marks]",
        marks: 3,
        modelAnswer:
          "As a primary check, the student could return to Site 4 at a similar time of day and repeat the 10-minute pedestrian count (ideally with a partner counting alongside to cross-check), while noting nearby land uses on a field sketch. As a secondary check, they could inspect OneMap or local transport maps to see whether a bus interchange, school, hawker centre or shopping mall sits 0.8 km from the MRT station. If repeated recounts stay high and the map confirms a major local attractor, Site 4 is a real geographical pattern rather than a counting slip.",
        markScheme: [
          {
            point: "Valid primary check: repeat the pedestrian count at Site 4 / count with a partner / make a land-use field sketch",
            keywords: ["repeat", "recount", "partner", "sketch", "yourself"],
          },
          {
            point: "Valid secondary check: consult OneMap, transport maps, or official planning/census data for a nearby bus stop, mall, school or hawker centre",
            keywords: ["onemap", "bus", "mall", "school", "hawker", "map", "census"],
          },
          {
            point: "Explains how the evidence distinguishes error from reality (consistent high counts + local attractor = real feature; much lower recount = error)",
            keywords: ["real", "attractor", "confirm", "slip", "human error", "consistent"],
          },
        ],
        commonError:
          "Giving two primary checks (or two secondary checks) instead of one of each, or suggesting deleting Site 4.",
        difficulty: "core",
        guideRef: "describing-patterns",
        hints: [
          "Primary = something you go out and measure yourself; secondary = an existing map or official record you consult.",
          "Explain how comparing the two results tells you whether it was a counting error or a real hotspot.",
        ],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q06",
        question:
          "A hiker measures a mountain trail as **6 cm** on a **1:25 000** map and expects a **1.5 km** walk, yet her GPS watch records **2.1 km** on the ground. **Check** her map calculation, then **suggest** two geographical reasons why the real walk was longer. [3 marks]",
        marks: 3,
        modelAnswer:
          "Her map calculation is accurate: on a 1:25 000 map, 4 cm equals 1 km (1 cm = 250 m), so 6 ÷ 4 = 1.5 km. However, maps project terrain onto a flat horizontal plane, so climbing steep uphill and downhill slopes adds real distance along the ground. In addition, tiny bends, zigzags and detours around rocks or streams are simplified out on the printed map (or missed when measuring straight stretches).",
        markScheme: [
          {
            point: "Verifies the 1:25 000 conversion correctly: 4 cm = 1 km (1 cm = 0.25 km), so 6 ÷ 4 = 1.5 km is correct",
            keywords: ["4 cm", "0.25", "250 m", "accurate", "correct", "right"],
          },
          {
            point: "Reason 1: maps measure flat horizontal distance, so walking uphill and downhill slopes adds extra ground distance",
            keywords: ["slope", "uphill", "steep", "horizontal", "flat", "hill"],
          },
          {
            point: "Reason 2: small twists, zigzags or detours on the trail are smoothed out on the map or missed during measurement",
            keywords: ["zigzag", "bend", "twist", "detour", "winding", "smoothed", "curve"],
          },
        ],
        commonError:
          "Claiming the hiker did her 1:25 000 arithmetic wrong (using 2 cm = 1 km) instead of recognising how 3D slopes and small bends add real length.",
        difficulty: "core",
        guideRef: "scale-distance",
        hints: [
          "First check 6 cm at 1:25 000 (where 4 cm = 1 km) — did she make a maths slip or not?",
          "Compare a flat 2D map line with walking up and down a winding mountain footpath.",
        ],
        strategy: "Sketch it",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q07",
        question:
          "A newspaper crops the world population graph so it shows only **1999–2022** with the vertical axis starting at **6 billion** instead of **0**. **Explain** how this cropped graph could mislead readers, and **explain** why the full graph curves upwards instead of forming a straight line. [4 marks]",
        diagram: POP_LINE,
        marks: 4,
        modelAnswer:
          "Starting the vertical axis at 6 billion instead of 0 exaggerates the 2-billion rise (6 to 8 billion) so it looks like an alarming vertical cliff, and cutting off 1804–1999 hides the long-term context of earlier slow growth. On the full graph, the line curves upwards because population growth compounds on a bigger starting base. Even if the percentage growth rate stays similar, 1% of 1 billion adds only 10 million people, whereas 1% of 7 billion adds 70 million people — seven times as many.",
        markScheme: [
          {
            point: "Truncated y-axis starting at 6 billion exaggerates the steepness, making the rise look like a vertical cliff",
            keywords: ["exaggerat", "steeper", "cliff", "truncated", "cut-off", "cut off"],
          },
          {
            point: "Cropping to 1999–2022 removes long-term context (1804–1999), misleading readers about how growth changed",
            keywords: ["context", "1804", "long-term", "earlier", "hides"],
          },
          {
            point: "Explains upward curve via compounding: growth builds on a larger starting population base",
            keywords: ["compound", "builds on", "larger base", "bigger population", "percentage"],
          },
          {
            point: "Supports with a numerical illustration (e.g. 1% of 1 billion = 10 million vs 1% of 7 billion = 70 million)",
            keywords: ["10 million", "70 million", "1%", "seven times"],
          },
        ],
        commonError:
          "Calling the cropped data 'fake numbers' rather than explaining that the values are real but the cut-off axis distorts the visual slope.",
        difficulty: "core",
        guideRef: "graphs-and-charts",
        hints: [
          "Split your answer into two halves: (1) how a cut-off y-axis and short time window distort a graph, and (2) why compounding bends a growth line upwards.",
          "Include the guide's 1% example comparing 1 billion with 7 billion.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q08",
        question:
          "Singapore lies at about **1°N, 104°E**. Using **15° of longitude per hour**, calculate Singapore's natural solar time difference from Greenwich (0°), then **explain** why its clocks have used **UTC+8** since **1982** and why Singapore has no real winter. [4 marks]",
        marks: 4,
        modelAnswer:
          "Dividing Singapore's longitude by 15° per hour gives 104 ÷ 15 ≈ 6.93, so naturally Singapore is about 7 hours ahead of Greenwich. However, while longitude sets natural solar time, governments choose official clock time zones for practical and economic reasons — Singapore adopted UTC+8 in 1982 to stay aligned with major regional trading partners. Because Singapore lies only about 1.3° north of the Equator (roughly 140–150 km away), the midday Sun stays high in the sky all year round, giving constant warm temperatures and no winter season.",
        markScheme: [
          {
            point: "Calculates natural solar time: 104 ÷ 15 ≈ 6.93, so about 7 hours ahead of Greenwich",
            keywords: ["6.9", "7 hours", "ahead", "divide"],
          },
          {
            point: "Distinguishes natural solar time from political/official clock time chosen by governments (UTC+8 since 1982)",
            keywords: ["government", "official", "clock", "practical", "trade", "partners", "choice"],
          },
          {
            point: "Links Singapore's low latitude (~1°N / 1.3°N, ~140–150 km from Equator) to its lack of winter",
            keywords: ["equator", "140", "150", "1.3", "close"],
          },
          {
            point: "Explains the solar mechanism: midday Sun stays high in the sky all year, keeping temperatures warm",
            keywords: ["midday sun", "high in the sky", "all year", "overhead", "warm"],
          },
        ],
        commonError:
          "Saying Singapore is hot because it is 'physically closer to the Sun' rather than because the midday Sun stays high in the sky all year near the Equator.",
        difficulty: "core",
        guideRef: "latitude-longitude",
        hints: [
          "Calculate 104 ÷ 15 first to find the natural solar difference in hours.",
          "Separate longitude (which controls natural solar time, though governments pick official clocks) from latitude (which controls midday Sun angle).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q09",
        question:
          "Look at Map B (scale **1:50 000**). Give the **compass direction** and straight-line **real distance** (a) from the **church (264617)** to the **car park (276629)**, and (b) from the **car park (276629)** to the **spot height 112 m (256645)**. Then **explain** how counting 1 km grid squares helps verify a scale calculation. [4 marks]",
        diagram: MAP_B,
        marks: 4,
        modelAnswer:
          "From the church (264617) to the car park (276629) is 1.2 km east and 1.2 km north, which is directly north-east; using Pythagoras, √(1.2² + 1.2²) = √2.88 ≈ 1.7 km (3.4 cm on a 1:50 000 map). From the car park (276629) to the 112 m spot height (256645) is 2.0 km west and 1.6 km north, which is north-west, with a straight-line distance of √(2.0² + 1.6²) = √6.56 ≈ 2.6 km (about 5.1–5.2 cm on the map). Counting 1 km OS grid squares provides a fast sense-check because every grid square is 1 km wide on both 1:50 000 and 1:25 000 maps, immediately catching scale-rule mix-ups or decimal-point errors (and reminding you that a diagonal is shorter than adding the two sides).",
        markScheme: [
          {
            point: "Church to car park: north-east and about 1.7 km (1.2 km E and 1.2 km N)",
            keywords: ["north-east", "northeast", "1.7", "1.2"],
          },
          {
            point: "Car park to 112 m spot height: north-west",
            keywords: ["north-west", "northwest"],
          },
          {
            point: "Car park to 112 m spot height distance: about 2.6 km (√(2.0² + 1.6²) ≈ 2.56 km; accept 2.5–2.6 km)",
            keywords: ["2.6", "2.56", "2.5"],
          },
          {
            point: "Explains grid sense-check: every OS square is 1 km across, catching scale mix-ups or place-value slips quickly",
            keywords: ["sense-check", "check", "error", "mistake", "mix-up", "diagonal", "decimal"],
          },
        ],
        commonError:
          "Adding the horizontal and vertical distances (1.2 + 1.2 = 2.4 km instead of 1.7 km) rather than finding the straight diagonal distance.",
        difficulty: "challenge",
        guideRef: "grid-references",
        hints: [
          "Subtract the eastings and northings for each pair to get the east–west and north–south legs in km.",
          "Check which direction each leg moves to name the 8-point compass direction.",
          "Use Pythagoras (a² + b² = c²) for each diagonal straight line, then explain why 1 km squares act as a safety check.",
        ],
        strategy: "Work it out from the map",
      },
      {
        kind: "written",
        id: "geo-skills-p4-q10",
        question:
          "*'A choropleth map is the best way to show how population is distributed across a region.'*\n\nReferring to the choropleth map of districts **A to F** and contrasting it with other mapping methods, **to what extent** do you agree? [6 marks]",
        diagram: CHORO,
        marks: 6,
        modelAnswer:
          "A choropleth map has real strengths for displaying regional population patterns. By using darker shading for higher density, the map of districts A to F immediately highlights the west-to-east gradient — from the crowded coastal west (District A at 1,000 or more and D at 500–999 people per km²) to the sparse eastern mountains (C and F at 0–99). It also makes comparing whole administrative areas, such as Singapore's planning areas, quick and clear once you check the key.\n\nHowever, choropleth maps have major weaknesses. Shading an entire district one flat colour hides local differences inside each area — for instance, most people in District B (100–499) might live in one coastal town while the rest is forest. Sharp colour changes along district borders also look artificial, and grouping figures into wide class intervals conceals whether a district sits near 105 or 495 people per km².\n\nOther mapping methods overcome these limits: a proportional symbol map places circles sized by population at exact towns or MRT interchanges, and a dot map (like John Snow's 1854 Soho map) reveals tight clusters without hiding internal variation.\n\nOverall, I only partly agree. A choropleth map is excellent for a rapid, big-picture comparison of whole districts, but it is not the best choice when local detail inside areas matters; combining it with proportional symbols or local data gives a far more accurate view.",
        markScheme: [
          {
            point: "Strength 1 with map evidence: clear visual pattern via darker = higher shading (e.g. A 1,000+ / D 500–999 on west coast vs C & F 0–99 in east)",
            keywords: ["darker", "1,000", "500–999", "0–99", "west", "east"],
          },
          {
            point: "Strength 2: quick area-by-area comparison of administrative units (e.g. districts or Singapore planning areas)",
            keywords: ["compare", "planning", "quick", "overview", "administrative"],
          },
          {
            point: "Weakness 1: uniform shading hides internal variations / differences inside each district",
            keywords: ["hides", "inside", "internal", "local", "uniform", "flat"],
          },
          {
            point: "Weakness 2: wide class intervals conceal exact values (e.g. 100–499) and/or sharp border jumps look artificial",
            keywords: ["class", "interval", "border", "artificial", "100–499", "exact"],
          },
          {
            point: "Contrasts with another mapping method: proportional symbol map (sized circles at exact points) or dot map (e.g. John Snow)",
            keywords: ["proportional", "symbol", "dot", "john snow", "circle"],
          },
          {
            point: "Balanced, justified conclusion answering 'to what extent' (partly agree — strong for overview, weak for local detail)",
            keywords: ["overall", "partly", "to some extent", "depends", "combining", "conclusion"],
          },
        ],
        commonError:
          "Writing a one-sided answer that only praises or only criticises choropleth maps, or omitting evidence from districts A to F and alternative map types.",
        difficulty: "challenge",
        guideRef: "describing-patterns",
        hints: [
          "Weigh both sides: list two strengths of choropleth maps (using evidence from districts A–F) and two weaknesses.",
          "Bring in at least one alternative map type from the toolkit, such as a proportional symbol map or dot map.",
          "Finish with a clear 'Overall, I partly agree / disagree because...' judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
