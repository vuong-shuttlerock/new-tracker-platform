/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        colors: {
            primaryBg: '#40427B',
            secondaryBg: '#D9E0E6',
            bg: '#F1F1F1',
            border: '#DFDFDF',
            textColor: '#4D4D4D'

        }
        ,transitionDuration: {
            '2000': '2000ms',
            '3000': '3000ms',
            '4000': '4000ms',
            '5000': '5000ms',
            '6000': '6000ms',
            '7000': '7000ms',
        }
        ,spacing: {
            'margin': '30px',
            'headerHight' : ''
        }
        ,screens: {
           'mb' : '440px',
           '3xl' : '1700px',
           '4xl': '2200px'
        }
        ,fontFamily: {
            'goldman': ['Goldman']
        }
    },

  },
 
  plugins: [],
}
