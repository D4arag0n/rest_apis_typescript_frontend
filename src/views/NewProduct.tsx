import { Link, Form, useActionData, type ActionFunctionArgs, redirect } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import ProductForm from "../components/ProductForm";

//La etiqueta <Form ></Form> se usa en lugar de la etiqueta <form></form> de html, esto para poder leer lo que hay en un 
//formulario con react-router-dom

//El nombre de la funcion "action" es una convencion que se usa para leer lo que hay en un formulario 
//con react-router-dom
//Esta funcion hay que mandarla llamar en el archivo router.tsx
export async function action({request} : ActionFunctionArgs){

    //asi recuperamos los datos que se ingresan al formulario
    const data = Object.fromEntries(await request.formData())

    let error = ''

    if(Object.values(data).includes('')){
        error = 'Todos los campos son obligatorios'
    }
    if(error.length){
        return error
    }

    //Esta funcion esta en /services/ProductService.ts
    await addProduct(data)

    return redirect('/') //El return siempre debe de ir
}

export default function NewProduct() {
    //Lo que se retorne de la funcion "action" se obtiene con este metodo useActionData(), 
    //de esta forma se hace disponible
    const error = useActionData() as string

  return (
    <>
        <div className=" flex justify-between">
            <h1 className=" text-4xl font-black text-slate-500">Registrar Producto</h1>
            <Link
                to="/"
                className=" rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
            >
                Volver a productos
            </Link>
        </div>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <Form className="mt-10" method="POST">
 
            <ProductForm />
            <input
            type="submit"
            className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
            value="Registrar Producto"
            />
        </Form>
    </>
  )
}
