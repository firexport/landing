import React from "react";

import GuideHead from "@/components/guides/GuideHead";
import { guide, texts } from "./guide";

export default function Head() {
  return <GuideHead guide={guide} texts={texts} />;
}
