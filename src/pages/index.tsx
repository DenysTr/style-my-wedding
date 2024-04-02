import * as React from "react";
import type { HeadFC, PageProps } from "gatsby";
import MaintenancePage from "./maintenance";
import favicon from "../images/SMWLogo.ico";

const IndexPage: React.FC<PageProps> = () => {
  return <MaintenancePage />;
};

export default IndexPage;

export const Head: HeadFC = () => (
  <title>
    {` Style My Wedding `}
    <link rel="icon" href={favicon} />
  </title>
);
