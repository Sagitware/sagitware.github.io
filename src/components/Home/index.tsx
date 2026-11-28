import { lazy } from 'react';
import IntroContent from "../../content/IntroContent.json";
import AboutContent from "../../content/AboutContent.json";
import ProductContent from "../../content/ProductContent.json";

const Container = lazy(() => import("../../common/Container"));
const ScrollToTop = lazy(() => import("../../common/ScrollToTop"));
const ContentBlock = lazy(() => import("../ContentBlock"));

const Home = () => {
    return(
        <Container>
            <ScrollToTop />
            <ContentBlock
                direction="right"
                title={IntroContent.title}
                content={IntroContent.text}
                id="intro"
            />
            <ContentBlock
                direction="left"
                title={ProductContent.title}
                content={ProductContent.text}
                section={ProductContent.section}
                id="product"
            />

        </Container>
    );
};

export default Home;