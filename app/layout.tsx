import "./globals.css";
export const metadata={title:"AI Week Radar",description:"A dashboard of the week's world AI updates — models, agents, live voice and safety, with sources."};
export const viewport={themeColor:"#fbfbfd"};
const themeInit=`(function(){try{var t=localStorage.getItem("ai-radar-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#08080a")}}catch(e){}})()`;
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{__html:themeInit}}/>{children}</body></html>)}
