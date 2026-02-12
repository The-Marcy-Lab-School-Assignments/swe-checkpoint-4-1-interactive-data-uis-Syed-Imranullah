export const fetchData = (url) => {

};

export const getProducts = () => {
    return fetch('https://dummyjson.com/products')
    .then((response) => {
        if(!response.ok) {
            throw new Error('Error occurred')
        }
        return response.json()
    })
    .then((data) => {
        return {data, error:null}
    })
    .catch((error) => {
        return { data: null, error: error.message }
    })
};

export const getProductById = (id) => {
   return fetch(`https://dummyjson.com/products/${id}`)
    .then((response) => {
        if(!response.ok) {
            throw new Error('Error occurred')
        }
        return response.json()
    })
    .then((data) => {
        return {data, error:null}
    })
    .catch((error) => {
        return { data: null, error: error.message }
    })
};


export const searchProducts = async (query) => {
    try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${query}`)
        if(!response.ok){

            throw new Error('Error occurred')
        }
            const data = await response.json()
            return { data: data, error: null}
    } 
    catch (error) {
        return { data: null, error: error.message }
    }
};

//getProducts().then(result => console.log(result));
//getProductById(4).then(result => console.log(result));