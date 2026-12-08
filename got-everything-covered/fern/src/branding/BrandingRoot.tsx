import React from "react";
import { Composition } from "remotion";
import { FacebookCheck, ProfileCheck64, ProfileCircle, YouTubeCheck } from "./Checks";
import { FacebookCover, FB, ProfileArt, YouTubeBanner, YT } from "./Scenes";
import { GecFacebookCheck, GecProfileCheck, GecYoutubeCheck } from "./gec/GecChecks";
import { GecFacebookCover, GecYoutubeBanner, GFB, GYT } from "./gec/GecCovers";
import { GecProfileArt } from "./gec/GecProfile";

// Channel-art stills. Render with:
//   npx remotion still src/branding/index.ts <Id> branding/<file>.png --frame=20
// (frame 20: no blinks or yawns on any character)

const common = { fps: 30, durationInFrames: 30 } as const;

const Profile800: React.FC = () => <ProfileArt size={800} />;
const Profile720: React.FC = () => <ProfileArt size={720} />;

// "Got Everything Covered" (channel rebrand) art.
const GecProfile800: React.FC = () => <GecProfileArt size={800} />;
const GecProfile720: React.FC = () => <GecProfileArt size={720} />;
const GecProfileCheckSun: React.FC = () => <GecProfileCheck bg="sun" />;
const GecProfileCheckNight: React.FC = () => <GecProfileCheck bg="night" />;
const GecProfileCheckSky: React.FC = () => <GecProfileCheck bg="sky" />;

export const BrandingRoot: React.FC = () => (
  <>
    <Composition id="ProfileYouTube" component={Profile800} width={800} height={800} {...common} />
    <Composition id="ProfileFacebook" component={Profile720} width={720} height={720} {...common} />
    <Composition id="ProfileCheck64" component={ProfileCheck64} width={64} height={64} {...common} />
    <Composition id="ProfileCircle" component={ProfileCircle} width={800} height={800} {...common} />
    <Composition id="BannerYouTube" component={YouTubeBanner} width={YT.w} height={YT.h} {...common} />
    <Composition id="CheckYouTube" component={YouTubeCheck} width={YT.w} height={YT.h} {...common} />
    <Composition id="CoverFacebook" component={FacebookCover} width={FB.w} height={FB.h} {...common} />
    <Composition id="CheckFacebook" component={FacebookCheck} width={FB.w} height={FB.h} {...common} />
    <Composition id="GecProfile" component={GecProfile800} width={800} height={800} {...common} />
    <Composition id="GecProfileFacebook" component={GecProfile720} width={720} height={720} {...common} />
    <Composition id="GecYoutubeBanner" component={GecYoutubeBanner} width={GYT.w} height={GYT.h} {...common} />
    <Composition id="GecFacebookCover" component={GecFacebookCover} width={GFB.w} height={GFB.h} {...common} />
    <Composition id="GecProfileCheck" component={GecProfileCheckSun} width={1200} height={800} {...common} />
    <Composition id="GecProfileCheckNight" component={GecProfileCheckNight} width={1200} height={800} {...common} />
    <Composition id="GecProfileCheckSky" component={GecProfileCheckSky} width={1200} height={800} {...common} />
    <Composition id="GecYoutubeCheck" component={GecYoutubeCheck} width={GYT.w} height={GYT.h} {...common} />
    <Composition id="GecFacebookCheck" component={GecFacebookCheck} width={GFB.w} height={GFB.h} {...common} />
  </>
);
