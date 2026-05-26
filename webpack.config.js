const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
	mode: 'development',

	entry: './src/index.ts',

	output: {
		path: path.resolve(__dirname, 'dist'),
		filename: 'bundle.js',
		clean: true,
	},

	resolve: {
		extensions: ['.ts', '.js'],
	},

	module: {
		rules: [
			// TypeScript
			{
				test: /\.ts$/,
				use: {
					loader: 'ts-loader',
					options: {
						compilerOptions: {
							experimentalDecorators: true
						}
					}
				}
			},

			// SCSS (CORRECTO Y SIMPLE)
			{
				test: /\.scss$/,
				use: [
					'to-string-loader',
					'css-loader',
					'sass-loader'
				]
			},
			{
				test: /\.(mp4|webm|ogg|svg|jpg)$/i,
				type: 'asset/resource',
			},
			{
				test: /\.(woff|woff2|eot|ttf|otf)$/i,
				type: 'asset/resource',
			}
		],
	},

	plugins: [
		new HtmlWebpackPlugin({
			template: './public/index.html',
		}),
	],

	devServer: {
		static: {
			directory: path.resolve(__dirname, 'dist'),
		},
		open: true,
		hot: true,
		port: 3000,
		historyApiFallback: {
			index: '/index.html'
		},
	},

	stats: {
		errorDetails: true,
	},
	output: {
		publicPath: '/',
	}
};