import React from 'react'
import { motion } from 'framer-motion'

const Button = ({text,handleFunction,disable}) => {
  return (
    <motion.button
          whileTap={{ scale: 0.9 }}
          className="login-button"
          onClick={handleFunction}
          disabled={disable}
        >
          {text}
        </motion.button>
  )
}

export default Button
