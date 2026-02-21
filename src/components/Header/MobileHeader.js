import { Box } from "@mui/material";
import { FlexRowCenter } from "../../utils/commonStyles";
import BasicModal from "../../utils/CommonModal";
import React from "react";

const MobileHeader = () => {
  const [open, setOpen] = React.useState(false);
  console.log('open==', open);
  return (
    <>
      <FlexRowCenter
        sx={{
          background: "red",
          height: "20vw",
          padding: "0vw 4vw",
          justifyContent: "space-between",
        }}>
        <Box>Logo</Box>
        <Box onClick={() => setOpen(!open)}>Menu Icon</Box>

        <BasicModal open={open} setOpen={setOpen} />
      </FlexRowCenter>
    </>
  );
};
export default MobileHeader;
