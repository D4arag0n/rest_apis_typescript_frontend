import { Link, Form, useActionData, type ActionFunctionArgs, redirect, type LoaderFunctionArgs, useLoaderData } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { getProductById, updateProduct } from "../services/ProductService";
import type { ProductType } from "../types";
import ProductForm from "../components/ProductForm";

//Ocupamos una funcion loader para poder obtener los datos desde la url
export async function loader({ params } : LoaderFunctionArgs){
    if(params.id !== undefined){
        const product = await getProductById(+params.id)

        if(!product){
            return redirect('/')
        }

        return product
    }
}   

//La etiqueta <Form ></Form> se usa en lugar de la etiqueta <form></form> de html, esto para poder leer lo que hay en un 
//formulario con react-router-dom

//El nombre de la funcion "action" es una convencion que se usa para leer lo que hay en un formulario 
//con react-router-dom
//Esta funcion hay que mandarla llamar en el archivo router.tsx
export async function action({request, params} : ActionFunctionArgs){

    //asi recuperamos los datos que se ingresan al formulario
    const data = Object.fromEntries(await request.formData())

    let error = ''

    if(Object.values(data).includes('')){
        error = 'Todos los campos son obligatorios'
    }
    if(error.length){
        return error
    }

    if(params.id !== undefined){
        //Esta funcion esta en /services/ProductService.ts
        await updateProduct(data, +params.id)

        return redirect('/') //El return siempre debe de ir
    }
    
}

const availabilityOptions = [
    { name: 'Disponible', value: true},
    { name: 'No Disponible', value: false}
]

export default function EditProduct() {
    //Lo que se retorne de la funcion "action" se obtiene con este metodo useActionData(), 
    //de esta forma se hace disponible
    const error = useActionData() as string

    const product = useLoaderData() as ProductType

    
     

  return (
    <>
        <div className=" flex justify-between">
            <h1 className=" text-4xl font-black text-slate-500">Editar Producto</h1>
            <Link
                to="/"
                className=" rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
            >
                Volver a productos
            </Link>
        </div>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <Form className="mt-10" method="POST">
 
            <ProductForm 
                product={product}
            />
            <div className="mb-4">
                <label
                    className="text-gray-800"
                    htmlFor="availability"
                >Disponibilidad:</label>
                <select 
                    id="availability"
                    className="mt-2 block w-full p-3 bg-gray-50"
                    name="availability"
                    defaultValue={product?.availability.toString()}
                >
                    {availabilityOptions.map(option => (
                    <option key={option.name} value={option.value.toString()}>{option.name}</option>
                    ))}
                </select>
            </div>

            <input
            type="submit"
            className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
            value="Editar Producto"
            />
        </Form>
    </>
  )
}
