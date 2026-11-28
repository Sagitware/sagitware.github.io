import { useState } from "react";
import { Row, Col, Drawer } from "antd";
import Container from "../../common/Container";
import { Button } from "../../common/Button";
import {
  HeaderSection,
  LogoContainer,
  Burger,
  NotHidden,
  Menu,
  CustomNavLinkSmall,
  Label,
  Outline,
  Span,
  Wordmark,
} from "./styles";

// Add an entry here once the matching section (an element with that id)
// exists on the page, e.g. { id: "about", label: "About" }.
const NAV_ITEMS: { id: string; label: string }[] = [
  { id: "product", label: "Products" },
];

const Header = () => {
  const [visible, setVisibility] = useState(false);

  const toggleButton = () => {
    setVisibility(!visible);
  };

  const MenuItem = () => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
      setVisibility(false);
    };
    return (
      <>
        {NAV_ITEMS.map(({ id, label }) =>
          id === "contact" ? (
            <CustomNavLinkSmall
              key={id}
              style={{ width: "180px" }}
              onClick={() => scrollTo(id)}
            >
              <Span>
                <Button>{label}</Button>
              </Span>
            </CustomNavLinkSmall>
          ) : (
            <CustomNavLinkSmall key={id} onClick={() => scrollTo(id)}>
              <Span>{label}</Span>
            </CustomNavLinkSmall>
          )
        )}
      </>
    );
  };

  return (
    <HeaderSection>
      <Container>
        <Row justify="space-between">
          <LogoContainer href="/" aria-label="Sagitware LLC home">
            <Wordmark>Sagitware</Wordmark>
          </LogoContainer>
          {NAV_ITEMS.length > 0 && (
            <>
              <NotHidden>
                <MenuItem />
              </NotHidden>
              <Burger onClick={toggleButton}>
                <Outline />
              </Burger>
            </>
          )}
        </Row>
        <Drawer closable={false} open={visible} onClose={toggleButton}>
          <Col style={{ marginBottom: "2.5rem" }}>
            <Label onClick={toggleButton}>
              <Col span={12}>
                <Menu>Menu</Menu>
              </Col>
              <Col span={12}>
                <Outline />
              </Col>
            </Label>
          </Col>
          <MenuItem />
        </Drawer>
      </Container>
    </HeaderSection>
  );
};

export default Header;