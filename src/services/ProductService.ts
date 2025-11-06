import { number, parse, pipe, safeParse, string, transform } from "valibot"
import { DraftProductsSchema, ProductSchema, ProductsSchema, type ProductType } from "../types"
import axios from "axios"

//Para la verificacion usaremos valibot
//>npm i valibot
type ProductData = {
    //este valor lo obtuvimos de la variable data que esta en la funcion "action" de NewProduct.tsx
    [k: string]: FormDataEntryValue
}

export async function addProduct(data : ProductData){
    try {
        const result = safeParse(DraftProductsSchema, {
            name: data.name,
            price: +data.price //El signo "+" convierte esa variable en numero
        })

        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products`
            await axios.post(url, { //Asi mandamos una peticion POST
                name: result.output.name,
                price: result.output.price
            })
        }else{
            throw new Error("Datos no válidos");
        }
    } catch (error) {
        console.log(error)
    }
}

export async function getProducts(){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`
        const { data } = await axios.get(url)
        const result = safeParse(ProductsSchema, data.data)
        if(result.success){
            return result.output
        }else{
            throw new Error('Error al obtener datos')
        }
        
    } catch (error) {
        console.log(error)
    }
}

export async function getProductById(id : ProductType['id']){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        const { data } = await axios.get(url)
        const result = safeParse(ProductSchema, data.data)
        if(result.success){
            return result.output
        }else{
            throw new Error('Error al obtener datos')
        }
        
    } catch (error) {
        console.log(error)
    }
}

export async function updateProduct(data: ProductData, id: ProductType['id']){
    try {
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: parse(pipe( string(), transform((value) => Number(value)), number() ), data.price ),
            availability: data.availability === "true"
        })
        console.log(result)
        if(result.success){
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
            await axios.put(url, result.output)
        }else{
            throw new Error('Error al editar el producto')
        }
        

    } catch (error) {
        console.log(error)
    }
}

export async function deleteProduct(id: ProductType['id']){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.delete(url)
    } catch (error) {
        console.log(error)
    }
}

export async function updatePruductAvailability(id: ProductType['id']){
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`
        await axios.patch(url)
    } catch (error) {
        console.log(error)
    }
}