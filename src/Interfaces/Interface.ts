


export interface LoginInterface{
    email:string
    password:string
}
export interface SignUpInterface extends LoginInterface{
  first_name:string
  last_name:string
  user_name?:string
  password_confirmation:string
    profile_image:File|null
}
export interface Item{
  id:string
  name:string
  price:string
  image_url:string
  created_at:string
  updated_at:string
}

export interface AddItem{
  name:string
  price:number
  image:File|null
}