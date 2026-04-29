

export default function Create() {
  return (
    <form className="space-y-4 p-4">
      <div>
        <label>Nama</label>
        <input
          type="text"
          name="name"
          className="border p-2 w-full"
        />
      </div>

      <div>
        <label>Desc</label>
        <input
          type="text"
          name="desc"
          className="border p-2 w-full"
        />
      </div>

      <button className="bg-blue-500 text-white px-4 py-2">
        Submit
      </button>
    </form>
  )
}