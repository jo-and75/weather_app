//webpack.prod.js 
import path from 'node:path'; 

export default{ 
    mode: 'production',
    entry: './src/template.html',
    output: { 
        module:true,
        path: path.resolve(import.meta.dirname,'dist'),
        clean: true,
    },
    devtool: 'eval-source-map',
    devServer:{ 
        watchFiles:['./src/template.html'],
    },
    module:{ 
        rules:[ 
            { 
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
        ],
    },
};