// Terminal output of `claude setup-token` 2.1.280, recorded against a mock token
// endpoint. The success frame redraws only the cells that differ from the prompt
// frame, so its text is readable only after both frames are rendered.
export const REDRAW_TOKEN = "sk-ant-oat01-FAKEfake0123456789_-FAKEfake0123456789_-FAKEfake0123456789_-FAKEfake0123456789_-FAKEfake0123456";

export const REDRAW_PROMPT_FRAME = [
  "\x1b7\x1b[r\x1b8\x1b[?25h\x1b[?25l\x1b[?2004h\x1b[?2031h\x1b[?1004hWelcome\x1b[9Gto\x1b[12GClaude\x1b[19GCode\x1b[24Gv2.1.280\r\r\n\r\r\n\x1b[2GThis\x1b[7Gwil",
  "l\x1b[12Gguide\x1b[18Gyou\x1b[22Gthrough\x1b[30Glong-lived\x1b[41G(1-year)\x1b[50Gauth\x1b[55Gtoken\x1b[61Gsetup\x1b[67Gfor\x1b[71Gyour\r\r\n\x1b[",
  "2GClaude\x1b[9Gaccount.\x1b[18GClaude\x1b[25Gsubscription\x1b[38Grequired.\r\r\n\r\r\n\x1b[2GBrowser\x1b[10Gdidn't\x1b[17Gopen?\x1b[23GUse\x1b[",
  "27Gthe\x1b[31Gurl\x1b[35Gbelow\x1b[41Gto\x1b[44Gsign\x1b[49Gin\x1b[52G(c\x1b[55Gto\x1b[58Gcopy)\r\r\n\r\r\n\x1b]8;id=1eqlw6e;https://claude.com",
  "/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88ed-5944d1962f5e&response_type=code&redirect_uri=",
  "https%3A%2F%2Fplatform.claude.com%2Foauth%2Fcode%2Fcallback&scope=user%3Ainference&code_challenge=qYJO7CyHvgUI",
  "Rrs0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS\x07h",
  "ttps://claude.com/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88\x1b]8;;\x07\r\r\n\x1b]8;id=1eqlw6e;https:/",
  "/claude.com/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88ed-5944d1962f5e&response_type=code&re",
  "direct_uri=https%3A%2F%2Fplatform.claude.com%2Foauth%2Fcode%2Fcallback&scope=user%3Ainference&code_challenge=q",
  "YJO7CyHvgUIRrs0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
  "SSSSSSSSS\x07ed-5944d1962f5e&response_type=code&redirect_uri=https%3A%2F%2Fplatform.claude.co\x1b]8;;\x07\r\r\n\x1b]8;id=1eql",
  "w6e;https://claude.com/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88ed-5944d1962f5e&response_t",
  "ype=code&redirect_uri=https%3A%2F%2Fplatform.claude.com%2Foauth%2Fcode%2Fcallback&scope=user%3Ainference&code_",
  "challenge=qYJO7CyHvgUIRrs0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=SSSSSSSSSSSSSSSSSSSSSSS",
  "SSSSSSSSSSSSSSSSSSSS\x07m%2Foauth%2Fcode%2Fcallback&scope=user%3Ainference&code_challenge=qYJO7CyHvgUIRr\x1b]8;;\x07\r\r\n",
  "\x1b]8;id=1eqlw6e;https://claude.com/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88ed-5944d1962f5e",
  "&response_type=code&redirect_uri=https%3A%2F%2Fplatform.claude.com%2Foauth%2Fcode%2Fcallback&scope=user%3Ainfe",
  "rence&code_challenge=qYJO7CyHvgUIRrs0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=SSSSSSSSSSSS",
  "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS\x07s0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=UPxhblECI0-07w7",
  "t3\x1b]8;;\x07\r\r\n\x1b]8;id=1eqlw6e;https://claude.com/cai/oauth/authorize?code=true&client_id=9d1c250a-e61b-44d9-88ed-5",
  "944d1962f5e&response_type=code&redirect_uri=https%3A%2F%2Fplatform.claude.com%2Foauth%2Fcode%2Fcallback&scope=",
  "user%3Ainference&code_challenge=qYJO7CyHvgUIRrs0D5h0zuTlMfEhdzS180LxA3kjPB8&code_challenge_method=S256&state=S",
  "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS\x07aqLBhdVVjkO-QSlQ01Hzo-TSsM\x1b]8;;\x07\r\r\n\r\r\n\x1b[2GHold\x1b[7GShift\x1b[13Gwhile\x1b[",
  "19Gselecting\x1b[29Gto\x1b[32Guse\x1b[36Gyour\x1b[41Gterminal's\x1b[52Gnative\x1b[59Gcopy\r\r\n\r\r\n\r\r\n\x1b[2GPaste\x1b[8Gcode\x1b[13Ghere\x1b[18",
  "Gif\x1b[21Gprompted\x1b[30G>\r\r\n\x1b[>0q\x1b[?u\x1b[c",
].join("");

export const REDRAW_SUCCESS_FRAME = [
  "\r\x1b[31C\x1b[1A************************************************\r\r\n\x1b[32G****o-TSsM\r\r\n\x1b[2K\x1b[G\x1b[1A\r\x1b[1C\x1b[12A\x1b[K\r\x1b[1C\x1b[",
  "1B✓\x1b[4GLong-lived\x1b[15Gauthentication\x1b[30Gtoken\x1b[36Gcreated\x1b[44Gsuccessfully!\r\x1b[1B\x1b[K\r\x1b[1B Your OAuth token (va",
  "lid for 1 year):\x1b[K\r\x1b[1B\x1b[K\r\x1b[1B sk-ant-oat01-FAKEfake0123456789_-FAKEfake0123456789_-FAKEfake0123456789_-FAKE",
  "fa\r\x1b[1B ke0123456789_-FAKEfake0123456\r\x1b[1C\x1b[2BStore this\x1b[13Gtoken\x1b[21Gcurely.\x1b[29GY\x1b[31Gu won't be able to \x1b[",
  "51Gee it again.\r\x1b[1C\x1b[2BUse\x1b[6Gthis\x1b[11Gtoken\x1b[17Gby\x1b[20Gsetting:\x1b[29Gexport\x1b[36GCLAUDE_CODE_OAUTH_TOKEN=<toke",
  "n>\r\x1b[1C\x1b[1B\x1b[K\r\x1b[1B\x1b[K\x1b[?25h\x1b[?1004l\x1b[>4m\x1b[<u\x1b[?2031l\x1b[?2004l\x1b(B\x0f\x1b[?1016l\x1b[?1006l\x1b[?1003l\x1b[?1002l\x1b[?1000l\x1b[?25",
  "h\x1b7\x1b[r\x1b8\x1b[?25h\x1b[?25h",
].join("");
