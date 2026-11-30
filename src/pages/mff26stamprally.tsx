import { Container, Typography } from "@mui/material";
import React from "react";
import { Layout } from "../layouts";
import { PageProps } from "gatsby";
import { Header } from "../components/layout/header";
import { Flex } from "../components/styled";
import { StaticImage } from "gatsby-plugin-image";
import mappdf from "../static/conventions/mff-26-stamp-rally-map.pdf";

const Page = (props: PageProps) => (
  <>
    <Flex
      col
      bgcolor="rgba(0,0,0,0.5)"
      sx={{
        py: 4,
        px: 2,
        a: {
          color: "#AFF",
        },
        h3: {
          mt: 3,
        },
        maxWidth: "800px",
        width: "100%",
      }}
    >
      <Typography variant="h1">MFF '26 Stamp Rally</Typography>
      <Typography variant="subtitle1"><a href={mappdf} target="_blank" rel="noopener noreferrer">Click to view the full map!</a></Typography>
      <a href={mappdf} target="_blank" rel="noopener noreferrer">
        <StaticImage src="../static/conventions/mff-26-stamp-rally-map.jpg" alt="MFF '26 Stamp Rally Map. Click to view full map." />
      </a>
    </Flex>
  </>
);

export default Page;
