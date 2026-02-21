import { Box, styled } from "@mui/material";

export const FlexBox = styled(Box)(() => ({
  display: "flex",
  //   "@media (max-width: 440px)": {},
}));

export const FlexRow = styled(FlexBox)(() => ({
  flexDirection: "row",
  //   "@media (max-width: 440px)": {},
}));

export const FlexColumn = styled(FlexBox)(() => ({
  flexDirection: "column",
  //   "@media (max-width: 440px)": {},
}));

export const FlexSpace = styled(FlexBox)(() => ({
  justifyContent: "space-between",
  //   "@media (max-width: 440px)": {},
}));

export const FlexColumnCenter = styled(FlexColumn)(() => ({
  alignItems: "center",
  //   "@media (max-width: 440px)": {},
}));

export const FlexRowCenter = styled(FlexRow)(() => ({
  alignItems: "center",
  //   "@media (max-width: 440px)": {},
}));
