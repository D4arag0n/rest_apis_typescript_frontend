import { Form, redirect, useFetcher, useNavigate, type ActionFunctionArgs } from "react-router-dom"
import type { ProductType } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProps = {
    product: ProductType
}

export async function action({params}: ActionFunctionArgs){
    if(params.id !== undefined){
        await deleteProduct(+params.id)

        return redirect('/')
    }
    
}

export default function ProductDetails({product}: ProductDetailsProps) {

    const fetcher = useFetcher()
    const navigate = useNavigate()
    const isAvailable = product.availability
  return (
    <tr className="border-b ">
        <td className="p-3 text-lg text-gray-800">
            {product.name}
        </td>
        <td className="p-3 text-lg text-gray-800">
            {formatCurrency(product.price)}
        </td>
        <td className="p-3 text-lg text-gray-800">
            <fetcher.Form method='POST'>
                <button
                    type="submit"
                    id="availability"
                    name="id"
                    value={product.id}
                    className={`${isAvailable ? 'text-black' : 'text-red-500'} 
                    font-bold border p-2 w-full rounded-lg hover:cursor-pointer uppercase text-xs`}
                >
                    {isAvailable ? 'Disponible' : 'No Disponible'}
                </button>
            </fetcher.Form>
            
        </td>
        <td className="p-3 text-lg text-gray-800 ">
            <div className="flex gap-2 items-center">
                <button
                    onClick={() => navigate(`/productos/${product.id}/editar`)}
                    className=" bg-indigo-600 p-1 w-full text-white font-bold text-center rounded-lg cursor-pointer hover:bg-indigo-500"
                >
                    Editar
                </button>

                <Form
                    className=" w-full"
                    method="POST"
                    action={`productos/${product.id}/eliminar`}
                    onSubmit={(e) => {
                        if(!confirm()){
                            e.preventDefault()
                        }
                    }}
                >
                    <input 
                        type="submit" 
                        value="Eliminar" 
                        className=" bg-red-600 p-1 w-full text-white font-bold text-center rounded-lg cursor-pointer hover:bg-red-500"
                    />
                </Form>
            </div>
        </td>
    </tr> 
  )
}
