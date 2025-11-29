import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { MdKeyboardArrowLeft } from "react-icons/md"
import "./EditItem.css";

function EditItem() {
  const [item, setItem] = useState<any>()
  const [preview, setPreview] = useState<string | null>(null)

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: null as File | null
  })

  const navigate = useNavigate()
  const params = useParams()

  useEffect(() => {
    axios.get(`https://dashboard-i552.onrender.com/api/items/${params.id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }).then(res => {
      setItem(res.data)
      setForm({
        name: res.data.name,
        price: res.data.price,
        image: null
      })
    })
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const fd = new FormData()
    fd.append("name", form.name)
    fd.append("price", form.price.toString())
    if (form.image) fd.append("image", form.image)
    fd.append("_method", "PUT")

    axios.post(`https://dashboard-i552.onrender.com/api/items/${params.id}`, fd, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data"
      }
    }).then(() => navigate("/dashboard"))
  }

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    setForm({ ...form, image: file })

    if (file) {
      const url = URL.createObjectURL(file)
      setPreview(url)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="container py-4"
      style={{ minHeight: "100vh" }}
    >

      <button
        style={{
          background: "none",
          color: "black",
          borderRadius: "50%",
        }}
        className="mt-2"
        onClick={() => navigate("/dashboard")}
      >
        <MdKeyboardArrowLeft size={30} />
      </button>

      <div className="mt-4 fs-1 fw-semibold mb-5">
        <span>EDIT ITEM</span>
      </div>

      <div className="row ">

        <div className="col-lg-6 col-md-6 col-12 mb-4">

          <div>
            <label className="form-label fw-semibold text-black-50 fs-4">Name</label>
            <input
              type="text"
              placeholder="Enter the product name"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-secondary-subtle rounded-1 w-100 mb-4 p-2"
            />
          </div>

          <div>
            <label className="form-label fw-semibold text-black-50 fs-4">Price</label>
            <input
              type="number"
              placeholder="Enter the product price"
              name="price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="border border-secondary-subtle rounded-1 w-100 p-2"
            />
          </div>

        </div>

        <div className="col-lg-6 col-md-6 col-12">

        <label
  htmlFor="uploadImage"
  className="uploadBox d-flex flex-column justify-content-center align-items-center"
  style={{ height: "calc(100% - 3rem)" }}
>

  {preview ? (
    <img
      src={preview}
      alt="preview"
      style={{ width: "50%", height: "100%", objectFit: "cover" }}
    />
  ) : (
    <img
      src={item?.image_url}
      style={{ width: "50%", height: "100%", objectFit: "cover" }}
    />
  )}

</label>


        </div>

      </div>

      <div className="text-center mt-5">
        <button
          className="mb-4 button border-0 py-2 px-5 rounded-1 text-white fs-4"
          type="submit"
        >
          Save
        </button>
      </div>

    </form>
  )
}

export default EditItem
