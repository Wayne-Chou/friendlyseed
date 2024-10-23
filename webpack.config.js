const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const HtmlWebpackPartialsPlugin = require("html-webpack-partials-plugin");

module.exports = {
  mode: process.env.NODE_ENV, // development production
  entry: {
    //頁面檔名:"對應檔名路徑"
    main: "./src/sass/style.scss",
    mains: "./src/js/mains.js",
    gameResult: "./src/js/game-result.js",
    game: "./src/js/game.js",
    game2: "./src/js/game2.js",
    animation: "./src/js/animation.js",
    LoginGameResult: "./src/js/login-game-result.js",
  },
  output: {
    path: path.resolve(__dirname, "pro"),
    filename: "assets/js/[name].js",
    assetModuleFilename: "assets/img/[name][ext][query]", //圖檔輸出在pro的哪裡
    publicPath: "auto",
  },
  module: {
    rules: [
      {
        test: /\.(scss|sass)$/,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [require("autoprefixer")],
              },
            },
          },
          "sass-loader",
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/,
        dependency: { not: ["url"] },
        use: [
          {
            loader: "file-loader",
            options: {
              name: "assets/img/[name].[ext]",
            },
          },
        ],
      },
      {
        test: /\.js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"], // 如使用babelconfig 此option可刪
          },
        },
        include: path.resolve(__dirname, "src"),
      },
    ],
  },
  plugins: [
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
    }),
    new MiniCssExtractPlugin({
      filename: "assets/css/[name].css",
    }),
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      //要多一頁html 就new一個HtmlWebpackPlugin 格式照下面填空就好
      template: path.resolve(__dirname, "./src/index.html"),
      minify: false, //HTML壓縮用，true是壓縮、false是不壓縮
      filename: "index.html",
      chunks: ["main", "mains"], //要多吃別支JS在後面新增就好 ex:['index','about']，先後順序有影響喔
    }),

    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login.html"),
      minify: false,
      filename: "login.html",
      chunks: ["login", "mains", "main"],
    }),

    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/register.html"),
      minify: false,
      filename: "register.html",
      chunks: ["mains", "main"],
    }),

    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/choose-unit.html"),
      minify: false,
      filename: "choose-unit.html",
      chunks: ["mains", "main"],
    }),

    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/transitionsPage.html"),
      minify: false,
      filename: "transitionsPage.html",
      chunks: ["mains", "main", "animation"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/choose-role.html"),
      minify: false,
      filename: "choose-role.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/roleTrans1.html"),
      minify: false,
      filename: "roleTrans1.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/roleTrans2.html"),
      minify: false,
      filename: "roleTrans2.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/roleTrans3.html"),
      minify: false,
      filename: "roleTrans3.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/roleTrans4.html"),
      minify: false,
      filename: "roleTrans4.html",
      chunks: ["mains", "main", "game"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Liu-work-rest.html"),
      minify: false,
      filename: "Liu-work-rest.html",
      chunks: ["mains", "main"],
    }),
    // 劉小帥結果頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/game-results.html"),
      minify: false,
      filename: "game-results.html",
      chunks: ["mains", "main", "gameResult"],
    }),
    // 李媽媽結果頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/game-results2.html"),
      minify: false,
      filename: "game-results2.html",
      chunks: ["mains", "main", "gameResult"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/mamaLi.html"),
      minify: false,
      filename: "mamaLi.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/mamaLi2.html"),
      minify: false,
      filename: "mamaLi2.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/mamaLi3.html"),
      minify: false,
      filename: "mamaLi3.html",
      chunks: ["mains", "main"],
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/mamaLi4.html"),
      minify: false,
      filename: "mamaLi4.html",
      chunks: ["mains", "main", "game2"],
    }),
    // 李媽媽作息頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/mamaLi-work-rest.html"),
      minify: false,
      filename: "mamaLi-work-rest.html",
      chunks: ["mains", "main"],
    }),
    // 遊戲進行中頁面
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/Game-in-progress.html"),
      minify: false,
      filename: "Game-in-progress.html",
      chunks: ["mains", "main"],
    }),
    // 遊戲完成頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/game-success-page.html"),
      minify: false,
      filename: "game-success-page.html",
      chunks: ["mains", "main"],
    }),
    // 登入後頁面
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-page.html"),
      minify: false,
      filename: "login-page.html",
      chunks: ["mains", "main"],
    }),
    // 李媽媽QRcode頁面
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mama.html"),
      minify: false,
      filename: "login-mama.html",
      chunks: ["mains", "main"],
    }),
    // 劉小帥QRcode頁面
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-Liu.html"),
      minify: false,
      filename: "login-Liu.html",
      chunks: ["mains", "main"],
    }),
    // 組別設定頁面
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/group-settings.html"),
      minify: false,
      filename: "group-settings.html",
      chunks: ["mains", "main"],
    }),
    // 登入選擇角色頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-choose-role.html"),
      minify: false,
      filename: "login-choose-role.html",
      chunks: ["mains", "main"],
    }),
    // 登入動畫頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/loginTransitionsPage.html"),
      minify: false,
      filename: "loginTransitionsPage.html",
      chunks: ["mains", "main", "animation"],
    }),
    // 登入李媽媽頁面1
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mamaLi.html"),
      minify: false,
      filename: "login-mamaLi.html",
      chunks: ["mains", "main"],
    }),
    // 登入李媽媽頁面2
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mamaLi2.html"),
      minify: false,
      filename: "login-mamaLi2.html",
      chunks: ["mains", "main"],
    }),
    // 登入李媽媽頁面3
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mamaLi3.html"),
      minify: false,
      filename: "login-mamaLi3.html",
      chunks: ["mains", "main"],
    }),
    // 登入李媽媽頁面4
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mamaLi4.html"),
      minify: false,
      filename: "login-mamaLi4.html",
      chunks: ["mains", "main", "game2"],
    }),
    // 登入李媽媽作息頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-mamaLi-work-rest.html"),
      minify: false,
      filename: "login-mamaLi-work-rest.html",
      chunks: ["mains", "main"],
    }),
    // 登入劉小帥頁面1
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-roleTrans1.html"),
      minify: false,
      filename: "login-roleTrans1.html",
      chunks: ["mains", "main"],
    }),
    // 登入後劉小帥頁面2
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-roleTrans2.html"),
      minify: false,
      filename: "login-roleTrans2.html",
      chunks: ["mains", "main"],
    }),
    // 登入後劉小帥頁面3
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-roleTrans3.html"),
      minify: false,
      filename: "login-roleTrans3.html",
      chunks: ["mains", "main"],
    }),
    // 登入後劉小帥頁面4
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-roleTrans4.html"),
      minify: false,
      filename: "login-roleTrans4.html",
      chunks: ["mains", "main", "game"],
    }),
    // 登入後劉小帥作息頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-Liu-work-rest.html"),
      minify: false,
      filename: "login-Liu-work-rest.html",
      chunks: ["mains", "main"],
    }),

    // 遊戲說明頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/game-description.html"),
      minify: false,
      filename: "game-description.html",
      chunks: ["mains", "main"],
    }),
    // 淨靈二三事
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/things-about-emissions.html"),
      minify: false,
      filename: "things-about-emissions.html",
      chunks: ["mains", "main"],
    }),
    // 究極攻略
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/ultimate-strategy.html"),
      minify: false,
      filename: "ultimate-strategy.html",
      chunks: ["mains", "main"],
    }),
    // 登入遊戲結果頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-game-results.html"),
      minify: false,
      filename: "login-game-results.html",
      chunks: ["mains", "main", "LoginGameResult"],
    }),
    // 登入遊戲結果李媽媽頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/login-game-results2.html"),
      minify: false,
      filename: "login-game-results2.html",
      chunks: ["mains", "main", "LoginGameResult"],
    }),
    // 團隊積分頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/team-points-table.html"),
      minify: false,
      filename: "team-points-table.html",
      chunks: ["mains", "main"],
    }),
    // 會員中心頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/member-page.html"),
      minify: false,
      filename: "member-page.html",
      chunks: ["mains", "main"],
    }),
    // 個人劉遊戲操作說明頁
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/game-description-page-liu.html"),
      minify: false,
      filename: "game-description-page-liu.html",
      chunks: ["mains", "main"],
    }),
    // 個人李媽媽遊戲操作說明頁
    new HtmlWebpackPlugin({
      template: path.resolve(
        __dirname,
        "./src/game-description-page-mama.html"
      ),
      minify: false,
      filename: "game-description-page-mama.html",
      chunks: ["mains", "main"],
    }),
    // 登入劉遊戲操作說明頁
    new HtmlWebpackPlugin({
      template: path.resolve(
        __dirname,
        "./src/login-game-description-page-liu.html"
      ),
      minify: false,
      filename: "login-game-description-page-liu.html",
      chunks: ["mains", "main"],
    }),
    // 登入李媽媽遊戲操作說明頁
    new HtmlWebpackPlugin({
      template: path.resolve(
        __dirname,
        "./src/login-game-description-page-mama.html"
      ),
      minify: false,
      filename: "login-game-description-page-mama.html",
      chunks: ["mains", "main"],
    }),

    new HtmlWebpackPartialsPlugin({
      path: path.join(__dirname, "./src/layout/header.html"),
      location: "header", //要放入的html tag位置
      template_filename: [
        "index.html",
        "login.html",
        "register.html",
        "choose-unit.html",
        "transitionsPage.html",
        "choose-role.html",
        "roleTrans1.html",
        "roleTrans2.html",
        "roleTrans3.html",
        "roleTrans4.html",
        "Liu-work-rest.html",
        "game-results.html",
        "mamaLi.html",
        "mamaLi2.html",
        "mamaLi3.html",
        "mamaLi4.html",
        "mamaLi-work-rest.html",
        "Game-in-progress.html",
        "game-success-page.html",
        "login-page.html",
        "login-Liu.html",
        "group-settings.html",
        "login-choose-role.html",
        "loginTransitionsPage.html",
        "login-roleTrans1.html",
        "game-description.html",
        "things-about-emissions.html",
        "ultimate-strategy.html",
        "login-roleTrans2.html",
        "login-roleTrans3.html",
        "login-roleTrans4.html",
        "login-game-results.html",
        "team-points-table.html",
        "game-results2.html",
        "login-mama.html",
        "login-mamaLi.html",
        "login-mamaLi2.html",
        "login-mamaLi3.html",
        "login-mamaLi4.html",
        "login-game-results2.html",
        "member-page.html",
        "login-mamaLi-work-rest.html",
        "login-Liu-work-rest.html",
        "game-description-page-liu.html",
        "game-description-page-mama.html",
        "login-game-description-page-liu.html",
        "login-game-description-page-mama.html",
      ], //需引用的頁面記得新增在這裡
    }),
    new HtmlWebpackPartialsPlugin({
      path: path.join(__dirname, "./src/layout/footer.html"),
      location: "footer",
      template_filename: [
        "index.html",
        "login.html",
        "register.html",
        "choose-unit.html",
        "transitionsPage.html",
        "choose-role.html",
        "roleTrans1.html",
        "roleTrans2.html",
        "roleTrans3.html",
        "roleTrans4.html",
        "Liu-work-rest.html",
        "game-results.html",
        "mamaLi.html",
        "mamaLi2.html",
        "mamaLi3.html",
        "mamaLi4.html",
        "mamaLi-work-rest.html",
        "Game-in-progress.html",
        "game-success-page.html",
        "login-page.html",
        "login-Liu.html",
        "group-settings.html",
        "login-choose-role.html",
        "loginTransitionsPage.html",
        "login-roleTrans1.html",
        "game-description.html",
        "things-about-emissions.html",
        "ultimate-strategy.html",
        "login-roleTrans2.html",
        "login-roleTrans3.html",
        "login-roleTrans4.html",
        "login-game-results.html",
        "team-points-table.html",
        "game-results2.html",
        "login-mama.html",
        "login-mamaLi.html",
        "login-mamaLi2.html",
        "login-mamaLi3.html",
        "login-mamaLi4.html",
        "login-game-results2.html",
        "member-page.html",
        "login-mamaLi-work-rest.html",
        "login-Liu-work-rest.html",
        "game-description-page-liu.html",
        "game-description-page-mama.html",
        "login-game-description-page-liu.html",
        "login-game-description-page-mama.html",
      ],
    }),
    new HtmlWebpackPartialsPlugin({
      path: path.join(__dirname, "./src/layout/head.html"),
      location: "head",
      template_filename: [
        "index.html",
        "login.html",
        "register.html",
        "choose-unit.html",
        "transitionsPage.html",
        "choose-role.html",
        "roleTrans1.html",
        "roleTrans2.html",
        "roleTrans3.html",
        "roleTrans4.html",
        "Liu-work-rest.html",
        "game-results.html",
        "mamaLi.html",
        "mamaLi2.html",
        "mamaLi3.html",
        "mamaLi4.html",
        "mamaLi-work-rest.html",
        "Game-in-progress.html",
        "game-success-page.html",
        "login-page.html",
        "login-Liu.html",
        "group-settings.html",
        "login-choose-role.html",
        "loginTransitionsPage.html",
        "login-roleTrans1.html",
        "game-description.html",
        "things-about-emissions.html",
        "ultimate-strategy.html",
        "login-roleTrans2.html",
        "login-roleTrans3.html",
        "login-roleTrans4.html",
        "login-game-results.html",
        "team-points-table.html",
        "game-results2.html",
        "login-mama.html",
        "login-mamaLi.html",
        "login-mamaLi2.html",
        "login-mamaLi3.html",
        "login-mamaLi4.html",
        "login-game-results2.html",
        "member-page.html",
        "login-mamaLi-work-rest.html",
        "login-Liu-work-rest.html",
        "game-description-page-liu.html",
        "game-description-page-mama.html",
        "login-game-description-page-liu.html",
        "login-game-description-page-mama.html",
      ],
    }),
  ],
  // devtool: 'source-map',// 開發完請刪掉pro裡的map檔或是先註解這個工具再建立發布包裝
  devServer: {
    host: "0.0.0.0",
    port: 8080,
    open: true,
  },
};
