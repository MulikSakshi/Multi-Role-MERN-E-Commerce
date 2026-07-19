import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  getFeaturedProductsApi,
  getLatestProductsApi,
  getTopRatedProductsApi,
} from "../api/productApi";
import { getActiveCategoriesApi } from "../api/categoryApi";
import { getActiveBrandsApi } from "../api/brandApi";
import ProductList from "../components/ProductList";
import { getImageUrl } from "../utils/getImageUrl";

const SectionHeader = ({ eyebrow, title, linkTo }) => (
  <div className="d-flex justify-content-between align-items-end mb-3">
    <div>
      <div className="section-eyebrow">{eyebrow}</div>
      <h3 className="display-font mb-0">{title}</h3>
    </div>
    {linkTo && (
      <Link to={linkTo} className="small text-brand fw-semibold text-decoration-none">
        View all →
      </Link>
    )}
  </div>
);

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [f, l, t, c, b] = await Promise.all([
          getFeaturedProductsApi(),
          getLatestProductsApi(),
          getTopRatedProductsApi(),
          getActiveCategoriesApi(),
          getActiveBrandsApi(),
        ]);
        setFeatured(f.data.data);
        setLatest(l.data.data);
        setTopRated(t.data.data);
        setCategories(c.data.data);
        setBrands(b.data.data);
      } catch (err) {
        // handled by empty states below
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  return (
    <>
      {/* Promotional banner */}
      <div style={{ background: "linear-gradient(135deg, #1f6f5c 0%, #16473b 100%)" }}>
        <Container className="py-5">
          <Row className="align-items-center">
            <Col md={7}>
              <div className="section-eyebrow text-white-50">New season, new finds</div>
              <h1 className="display-font text-white mb-3" style={{ fontSize: "2.75rem" }}>
                Shop from vendors you'll actually trust.
              </h1>
              <p className="text-white-50 mb-4" style={{ maxWidth: 480 }}>
                Every seller on ShopiO is verified and every product is rated by real
                customers. Browse thousands of items across electronics, fashion, and more.
              </p>
              <Link to="/shop" className="btn btn-accent btn-lg">
                Start shopping
              </Link>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="py-5">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" />
          </div>
        ) : (
          <>
            {/* Active categories */}
            {categories.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Browse" title="Shop by category" />
                <Row className="g-3">
                  {categories.slice(0, 6).map((c) => (
                    <Col key={c._id} xs={6} md={4} lg={2}>
                      <Link
                        to={`/shop?category=${c._id}`}
                        className="d-block text-center text-decoration-none text-reset"
                      >
                        <div
                          className="rounded-3 overflow-hidden mb-2"
                          style={{ aspectRatio: "1/1", background: "#f2f0ec" }}
                        >
                          {c.categoryImage && (
                            <img
                              src={getImageUrl(c.categoryImage)}
                              alt={c.categoryName}
                              className="w-100 h-100"
                              style={{ objectFit: "cover" }}
                            />
                          )}
                        </div>
                        <span className="small fw-semibold">{c.categoryName}</span>
                      </Link>
                    </Col>
                  ))}
                </Row>
              </section>
            )}

            {/* Popular brands */}
            {brands.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Trusted names" title="Popular brands" />
                <div className="d-flex flex-wrap gap-3">
                  {brands.slice(0, 8).map((b) => (
                    <Link
                      key={b._id}
                      to={`/shop?brand=${b._id}`}
                      className="border rounded-3 px-3 py-2 text-decoration-none text-reset small fw-semibold"
                    >
                      {b.brandName}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Featured products */}
            {featured.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Curated" title="Featured products" linkTo="/shop" />
                <ProductList products={featured} />
              </section>
            )}

            {/* Latest products */}
            <section className="mb-5">
              <SectionHeader eyebrow="Just in" title="Latest arrivals" linkTo="/shop?sort=newest" />
              <ProductList products={latest} />
            </section>

            {/* Top rated products */}
            {topRated.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Customer favorites" title="Top rated" linkTo="/shop?sort=rating" />
                <ProductList products={topRated} />
              </section>
            )}
          </>
        )}
      </Container>
    </>
  );
};

export default Home;
