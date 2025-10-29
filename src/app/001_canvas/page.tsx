'use client'
import { useState, useRef, useEffect } from 'react'

export default function Canvas_001(){
    const canvasRef = useRef(null);
    const [context, setContext] = useState(null)

    useEffect(()=>{
        // use client니까 type window !== undefined 체크 안 해도 괜찮지 않을까요?
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        setContext(ctx)

        canvas.width = window.innerWidth * 0.8
        canvas.height = window.innerHeight * 0.8

        if(canvas){
            ctx.fillStyle = 'blue'
            ctx.fillRect(100, 150, 50, 100)
            
            // 초록색 왜 안 나올까요?
            // height 오타 때문이었네요 ,,,
            // 사각형 표현하는것 까지 해봤습니다.
            ctx.fillStyle = 'green'
            ctx.fillRect(100, 300, 30, 30)
        }
    },[])
    return(
        <div style={{width:'600px', height:'600px'}}>
            <h1>Canvas_001</h1>
            <p>Hello World</p>
            <hr/>
            <canvas ref={canvasRef}/>
        </div>
    )
}