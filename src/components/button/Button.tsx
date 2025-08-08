import { type ComponentProps } from 'react'

type TVariant = "danger" | "succes" | "warning" | "primary" | "secandary"

type TButton = ComponentProps<`button`> & {
  variant?: TVariant
}

function Button({ children, variant,style, ...rest }: TButton) {

  // console.log(ChecvkVariant(variant))
  return (
    <button {...rest} style = {{borderRadius:"4px",padding:"4px 8px",...style,...ChecvkVariant(variant) }}>
    { children }

    </button >
   
      
    
  )
}

export default Button

function ChecvkVariant(variant?: TVariant) {
  if (variant === 'primary') {
    return { backgroundColor: "blue", color: "white" }

  }

  if (variant === "danger") {
    return {
      backgroundColor: "gray", color: 'white'
    }
  }

  if (variant === "succes") {
    return {
      backgroundColor: "green", color: "white"
    }
  }
  if (variant === "secandary") {
    return { backgroundColor: "yellow", color: "white" }
  }

  if (variant === "warning") {
    return { backgroundColor: "red", color: "white" }
  }

}
