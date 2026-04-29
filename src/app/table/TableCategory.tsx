import Link from "next/link";
import Image from "next/image";
import Trash from '../components/picture/trash.png'
import Pencil from '../components/picture/pencil.png'

export default function Table() {
    return (
        <table className="table-auto border border-gray-300 w-full border-collapse">
            <thead className="bg-gray-200">
                <tr>
                    <th className="border px-4 py-2">Nama</th>
                    <th className="border px-4 py-2">desc</th>
                    <th className="border px-4 py-2">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr className="text-center">
                        <td className="border px-4 py-2">jbjijbv</td>
                        <td className="border px-4 py-2">nhjjkbjbv</td>
                        <td className="border px-4 py-2">
                            <div className="flex justify-center gap-4">
                                <Link href=''>
                                <Image src={Pencil} alt="" width={40} height={40} />
                                </Link>
                                <form>
                                    <input type="hidden"/>
                                    <button type="submit">
                                <Image src={Trash} alt="" width={40} height={40} />
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
            </tbody>
        </table>
    );
}