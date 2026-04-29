import Table from './TableCategory'
import Link from 'next/link'

export default function DashboardLayout() {
  return (
    <>
        <div className='flex flex-col items-end'>
          <h1 className='w-full text-center text-[30px] font-bold'>CRUD</h1>
          <Link
            href="table/create"
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 mt-4 mr-4 mb-4 inline-block"
          >
            + Add Data
          </Link>
        </div>
        <main className='m-4'>
            <Table/>
        </main>
    </>
  )
}