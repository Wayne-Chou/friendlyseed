const path = require('path');
const webpack  = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const FileIncludeWebpackPlugin = require('file-include-webpack-plugin')

module.exports = {
    mode: process.env.NODE_ENV,// development production
    entry: {//頁面檔名:"對應檔名路徑"
        main: './src/sass/style.scss',
        // index: './src/js/index.js',
        // about: './src/js/about.js',
    },
    output: {
        path: path.resolve(__dirname, 'pro'),
        filename: 'asset/js/[name][hash].js',
    },
    module: {
        rules: [
            {
                test: /\.(css|sass|scss)$/i,
                use: [MiniCssExtractPlugin.loader,"css-loader",
                {
                    loader: "postcss-loader",
                    options: {
                        postcssOptions: {
                            plugins: [
                                require('autoprefixer')
                            ],
                        },
                    },
                  },"sass-loader"],
            },
            {
                test: /\.m?js$/,
                exclude: /(node_modules|bower_components)/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']// 如使用babelconfig 此option可刪
                    }
                },
                include: path.resolve(__dirname, 'src'),
            }, 
        ],
    },
    plugins: [
        new webpack.ProvidePlugin({
            $: 'jquery',
            jQuery: 'jquery'
        }),
        new MiniCssExtractPlugin({
            filename: "asset/css/[name][hash].css"
        }),
        new CleanWebpackPlugin(),
        new FileIncludeWebpackPlugin(
            {
                source: './', // relative path to your templates
                replace: [{
                    regex: /\[\[FILE_VERSION]]/, // additional things to replace
                    to: 'v=1.0.0',
                }],
            },
        ),
        new HtmlWebpackPlugin({//要多一頁html 就new一個HtmlWebpackPlugin 格式照下面填空就好
            template: path.resolve(__dirname, './index.html'),
            filename: 'index.html',
            chunks: ['main'],//要多吃別支JS在後面新增就好 ex:['index','about']，先後順序有影響喔
        }),
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, './about.html'),
            filename: 'about.html',
            chunks: ['main'],
        }),
    ],
    // devtool: 'source-map',// 開發完請刪掉pro裡的map檔或是先註解這個工具再建立發布包裝
    devServer:{
        host: 'localhost',
        port: 8080,
        open: true
    },
};