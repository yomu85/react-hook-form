import React from "react"
import { Button } from "./components/ui/button"
import { useForm, UseFormRegister } from "react-hook-form"

interface IFormValues {
  "이름": string
  "지역": string
}

const Input = React.forwardRef<
  HTMLInputElement,
  { label: string } & ReturnType<UseFormRegister<IFormValues>>
>(({ onChange, onBlur, name, label }, ref) => (
  <>
    <label>{label}</label>
    <input name={name} ref={ref} onChange={onChange} onBlur={onBlur} />
  </>
))

const App = () => {
  const { register, handleSubmit, formState: {errors} } = useForm<IFormValues>({
    defaultValues: {
      "이름": "",
      "지역": ""
    },
  })
  const onSubmit = (data: IFormValues) => {
    return console.log(data)
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input label="이름" {...register("이름", {required: "이름을 입력해주세요"})} />
      {/* 에러 메시지 표시 */}
      {errors["이름"] && (
        <span style={{ color: "red", fontSize: "12px"}}> {errors["이름"].message}</span>
      )}
      <Input label="지역" {...register("지역")} />
      <Button>제출</Button>
    </form>
  )
}



export default App