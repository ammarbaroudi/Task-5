import { useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import type { Item } from "../../Interfaces/Interface";
import { Card, Row, Col, Form, Pagination } from "react-bootstrap";
import "./ListItems.css";
import axios from "axios";
function ListItems() {
  const data = useLoaderData<Array<Item>>();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const items = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const navigate = useNavigate();
  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setShowConfirm(true);
  };
  const deleteItem = (id: string) => {
    axios
      .delete(`https://dashboard-i552.onrender.com/api/items/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/json",
        },
      })
      .then((res) => {
        console.log(res)
        navigate("/dashboard");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="p-4">
      <>
        <Form.Control
          type="text"
          placeholder="Search product by name"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="mb-4 shadow-sm rounded-pill px-4 py-2"
          style={{
            maxWidth: "450px",
            margin: "0 auto",
            border: "1px solid #ddd",
          }}
        />
        <div className="edit text-end ">
          <Link
            className="mb-3 btn button border-0 px-5 py-3 text-light"
            to={"AddItem"}
          >
            ADD NEW PRODUCT
          </Link>
        </div>
        <Row className="g-4 mt-3 ">
          {currentItems.map((item) => (
            <Col
              key={item.id}
              xs={12}
              sm={12}
              md={6}
              lg={currentItems.length <= 4 ? 6 : 3}
            >
              <Card
                className=" item-card p-3 rounded-4 "
                style={{
                  boxShadow: " 8px 8px 4px 0px #00000040",
                  minHeight: "300px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                  background: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/dashboard/ShowProduct/${item.id}`)}
              >
                <Card.Img
                  src={item.image_url}
                  alt={item.name}
                  className="item-image"
                  style={{
                    width: "100%",
                    maxHeight: "250px",
                    objectFit: "contain",
                  }}
                />

                <div className="overlay">
                  <h5 className="item-name">{item.name}</h5>

                  <div className="button-group">
                    <Link
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      to={`EditItem/${item.id}`}
                      className="edit-btn"
                    >
                      Edit
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteClick(item.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        <Pagination className="d-flex justify-content-center mt-4">
          <Pagination.Prev
            onClick={() =>
              setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev))
            }
            disabled={currentPage === 1}
          />

          {Array.from({ length: totalPages }, (_, index) => (
            <Pagination.Item
              key={index}
              active={currentPage === index + 1}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}

          <Pagination.Next
            onClick={() =>
              setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))
            }
            disabled={currentPage === totalPages}
          />
        </Pagination>
        {showConfirm && (
          <div
            className="confirm-overlay"
            style={{
              background: " rgba(0, 0, 0, 0.4)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="confirm-box px-2">
              <p className="fw-semibold" style={{ fontSize: "20px" }}>
                ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?
              </p>

              <div className="confirm-buttons">
                <button
                  className="yes-btn"
                  onClick={() => {
                    deleteItem(selectedId!);
                    setShowConfirm(false);
                  }}
                >
                  Yes
                </button>

                <button
                  className="no-btn"
                  onClick={() => setShowConfirm(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    </div>
  );
}

export default ListItems;
