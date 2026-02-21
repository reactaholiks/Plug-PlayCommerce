import React from "react";
import { Box, Modal, Typography } from "@mui/material";
import { useMobileCheck } from "./useMobileUtility";

const BasicModal = ({
  top,
  left,
  open,
  width,
  height,
  bgcolor,
  bgImg,
  Component,
  handleClose,
  overflowData,
  showLogo = false,
  amaLogoTop = "32px",
  amaLogoLeft = "210px",
  ModalCloseButtonColor,
  ModalCloseButtonStyles,
  CloseIconStyle,
  CloseTextStyle,
  MainBoxStyles,
  InnerBoxStyles,
  ModalCloseButtonDisplay,
  ModalCloseIconHeight,
  ModalCloseIconWidth,
  isMsiteCloseIconVisible = true,
  iconPosition,
  mobileTop,
  iconRight,
  mobileJustifyContent,
  mobileColor,
  mobileMargin,
  isDesktopInnerContentCenterAligned = true,
  CloseIcon,
  mSiteCloseStyles,
  hideScrollBar = false,
  msiteCloseIconStyles,
}) => {
  const isMobile = useMobileCheck();

  return (
    <Box>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <>
          <Box
            sx={{
              ...MainBoxStyles,
              top: top,
              left: left,
              width: "100%",
              height: "100%",
              overflowY: overflowData,
              backgroundColor: "red",
              "::-webkit-scrollbar": {
                width: "10vw",
                display: hideScrollBar ? "none" : "initial",
              },
              "@media (max-width: 440px)": {
                "::-webkit-scrollbar": {
                  width: "10vw",
                },
              },
              "::-webkit-scrollbar-thumb": {
                border: "1px solid transparent",
                borderRadius: "30%",
              },
            }}></Box>
        </>
      </Modal>
    </Box>
  );
};
export default BasicModal;
