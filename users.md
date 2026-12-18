---
layout: default
ref: users
lang: en
---

## Church Slavonic : For Users

You can easily enter, edit, and publish Church Slavonic texts in standard, popular software.

### Google Docs

The easiest way to work with Church Slavonic texts is in [Google Docs](https://docs.google.com/document/u/0/). For this you do not need to install any specialized software or fonts. Simply open a new document and select one of our fonts. To do this, in the Font menu click More fonts, then in the window type the name of the font into the search bar. Only those fonts that have been added to Google Fonts are available: for now you can use [Pochaevsk, Ponomar, Triodion, Monomakh or Shafarik](https://fonts.google.com/?lang=cu_Cyrl).

  ![fonts in Google Docs](/images/fontsetup-google.png)

This functionality works also in the mobile version of the app on Android, but the Church Slavonic font needs to be first selected in the desktop version of the document.

  ![fonts in Android](/images/fontsetup-android.png)

Unfortunately it is not possible to indicate that the language of the document is Church Slavonic, so spell checking and hyphenation are not supported.

If you need to type Church Slavonic without installing a keyboard driver, you can also use the [virtual keyboard](https://github.com/slavonic/cu-virtual-keyboard).

### LibreOffice

The most versatile software for Church Slavonic is [LibreOffice](https://www.libreoffice.org/). Starting with version 5.0, it allows you to specify Church Slavonic (which it calls Church Slavic) as a document language. You can then take advantage of a number of features such as Cyrillic numerals (for page numbering, etc.), hyphenation and spell checking.

* Install the Church Slavonic fonts from [our site](fonts.html) and, if needed, the 
  Church Slavonic [keyboard drivers for your operating system](keyboard.html).

* If you have not already, upgrade LibreOffice to version 5.0 or later. You can download the 
  [latest version from the Document Foundation](https://www.libreoffice.org/download/download-libreoffice/). While you can view and edit Church Slavonic text in LibreOffice 4 and earlier, you will not be able to take advantage 
  of spellchecking, hyphenation and other features.

* Install the Church Slavonic Spelling and Hyphenation dictionaries. To do this, download 
  [the extension](https://extensions.libreoffice.org/extensions/church-slavonic-dictionary).
  To install, open LibreOffice, from the Tools menu select Extension Manager. The Extension Manager window will open. 
  Click the Add... button, and select the cu-lo.oxt file. When the License Agreement window opens, scroll to the end of 
  the license agreement text and click Accept.

  ![install extension](https://www.ponomar.net/images/extension_install.png)

* To set the document text to Church Slavonic, select Options from the Tools menu. Under Language Settings, select Languages. 
  The Language Settings panel will appear. Under Default Languages for Documents, select Church Slavic. 
  If you need to number the pages of a document in Cyrillic numerals, you will also need to select Church Slavic under 
  Locale Setting.

  ![locate setting](https://www.ponomar.net/images/locale_libreoffice.png)

* To turn on hyphenation, select Paragraph from the Format menu. Click on the Text Flow tab. Under Hyphenation, 
  click Automatically.

  ![enable hyphenation](https://www.ponomar.net/images/hyphenation_writer.png)
  
* To number your pages in Cyrillic numerals, click Page Number from the Insert menu. Then double-click the resulting 
  page number. The Edit Fields dialog will open. Under Format select Native Numbering and click OK. 
  (*Note*: the default locale must be set to Church Slavic for this to work.)

  ![cyrillic page numbers](https://www.ponomar.net/images/native_number.png)
  
* In LibreOffice Calc, you can sort data according to the Church Slavonic alphabetical order. To do this, select 
  Sort from the Data menu. Go to the Options tab. Under Language select Church Slavic.

  ![sorting](https://www.ponomar.net/images/sort_calc.png)
  
* The Slavonic Computing Initiative also provides the 
  [Church Slavonic Converter Extension](https://extensions.libreoffice.org/extensions/church-slavonic-converter).
  It allows you to convert Church Slavonic documents into Unicode from UCS, HIP and other legacy codepages. 
  It converts a selection, or if no selection is made, the entire document. The source code is available 
  [on GitHub](https://github.com/slavonic/cuconverter-LO).
  
* There are still some bugs: 
   - [85731](https://bugs.documentfoundation.org/show_bug.cgi?id=85731): Cannot specify `_` as hyphenation symbol. As a workaround to this bug, you can enable the `ss01` OpenType feature
(by setting the font name to, e.g., `Ponomar:ss01`). Please take a look at
[the font documentation](https://www.ponomar.net/files/fonts-churchslavonic.pdf) for more information.

### Microsoft Office

Starting with Microsoft Office 2016, you can edit Church Slavonic
texts without needing to install any additional software. Simply
install the Church Slavonic fonts from [our site](fonts.html) and, if needed, the 
Church Slavonic [keyboard drivers for Windows](keyboard.html).

Then select the font in Office and display / edit your text.
In order to
support all of the font features (such as ligatures), you
may need to turn on advanced font features. To do this,
open the Font dialog and click on the Advanced tab.
Then, under OpenType Features select All from the dropdown menu
labeled Ligatures. Stylistic sets may also be turned on
by selecting them from the dropdown menu labeled Stylistic sets.

  ![MS Word](images/fontsetup-word.png)

Note the following limitations:

* There is no way to turn on multiple Stylistic sets at a time.
* There is no way to select Stylistic alternatives.

As well, Microsoft still does not recognize Church Slavonic as a
valid language, so hyphenation and spellchecking are 
not available, even as third-party extensions.
We suggest [using LibreOffice](https://www.libreoffice.org/download/download-libreoffice/) instead,
or complaining to [Microsoft Technical Support](https://support.microsoft.com/en-us/contactus).

### XeTeX and LuaTeX

To work with Church Slavonic texts in TeX, you will need to use a modern Unicode-compatible TeX engine such as XeTeX or LuaTeX.
Both are part of the [TeX Live distribution](https://www.tug.org/texlive/). If you have a complete TeX Live installation, you will have the `churchslavonic` package. This means that you can now type Church Slavonic texts using the standard commands of Polyglossia. The `churchslavonic` package offers additional macros for Cyrillic numerals, drop caps and other features. See the documentation for [Polyglossia](https://mirrors.ctan.org/macros/unicodetex/latex/polyglossia/doc/polyglossia.pdf) and [churchslavonic](http://ctan.altspu.ru/language/churchslavonic/churchslavonic-en.pdf) for details.

* Here is a [sample TeX file](https://www.ponomar.net/files/sample.tex)
  and its [resulting PDF output](https://www.ponomar.net/files/sample.pdf) to get you started.

* For spellchecking of documents in Church Slavonic, install Hunspell and the [Hunspell Church Slavonic dictionary](https://github.com/slavonic/hunspell-cu/releases).
  You can spellcheck a Church Slavonic TEX file by running `hunspell -d cu -t your-file-name.tex`.

* Take a look also at [a set of tools](https://github.com/EliseyP/csl_odt2tex) for formatting, layout, and preparation of texts in LibreOffice and TeX.

* If you do not have a full installation of TeX Live or are using an older version, you may need to install the hyphenation patterns for Church Slavonic. To do this, run the following command: 

  ```
  tlmgr install hyphen-churchslavonic
  ```
  
  Then rebuild the XeLaTeX and LuaLaTeX formats with this command: 
  
  ```
  fmtutil --byfmt xelatex 
  fmtutil --byfmt lualatex
  ```
  
  Then you need to install the `churchslavonic` package by running the command:
  
  ```
  tlmgr install churchslavonic
  ```
  
* If you have another distribution of TeX, you may need to install the hyphenation patterns and additional packages manually. You can get the hyphenation patterns [from GitHub](https://github.com/slavonic/cu-tex/tree/master/hyphenation) and [Church Slavonic package on CTAN](https://www.ctan.org/tex-archive/language/churchslavonic). Follow the instructions in the documentation.

### MikTeX

MikTeX features automatic installation of packages, referenced by a document. However, hyphenation patterns are not loaded automatically. To make Church Slavonic hyphenation work, enable `churchslavonic` language in MikTeX console.

### Visual Studio Code

If you use TeX, develop webistes, or write code, you will find [Visual Studio Code](https://code.visualstudio.com/) useful. It is a free, portable source code editor that can be used, among other things, for editing the raw Church Slavonic liturgical texts stored in 
[XML](https://github.com/slavonic/cu-books) and 
[Markdown](https://github.com/slavonic/cumd) formats. 

  ![VS Code](https://www.ponomar.net/images/vscode.png)

To set up editing Church Slavonic texts in Visual Studio Code:

* Install [Church Slavonic Markdown
Extensions](https://marketplace.visualstudio.com/items?itemName=pgmmpk.vscode-church-slavonic).

* Open the Markdown preview pane (press `Ctrl+Shift+P` to open the palette and select 
`Markdown: Open Preview to the Side`).

* Install the [VS Code Church Slavonic
Keyboard](https://marketplace.visualstudio.com/items?itemName=pgmmpk.vscode-church-slavonic-keyboard).

* Initially the keyboard is off. To toggle, press `Ctrl+Alt+Space` (on GNU/Linux, `Meta+Space`)
or select the command `Church Slavonic Keyboard: Toggle` from the palette.

* It is best to edit text using a monospaced font supporting Unicode 10.0 or newer.
See our [FiraSlav font](fonts.html). To change the font for the editor,
place the line `"editor.fontFamily": "Fira Slav"` in the `User Settings` file.

### Adobe InDesign

Once you have installed the Church Slavonic fonts from [this page](fonts.html), you should be able to work with Church 
Slavonic texts in Adobe InDesign. To get support for Church Slavonic hyphenation and spellchecking, download the 
[Church Slavonic Dictionary Extension for LibreOffce](http://extensions.libreoffice.org/extensions/church-slavonic-dictionary);
then follow [the instructions](https://helpx.adobe.com/indesign/kb/add_cs_dictionaries.html) to install it into InDesign.
Automated page numbering using Cyrillic numerals is not available. If you need it, [ask Adobe](https://helpx.adobe.com/contact.html?step=IDSN)
to add this feature.

### Where is the letter / symbol that I need?

Tables of Church Slavonic letters and other symbols are available in the documentation:

* [Church Slavonic Typography in Unicode](http://www.unicode.org/notes/tn41/) - Unicode Technical Note #41. Provides tables of all relevant characters encoded in Unicode.
* [Ponomar Project Private Use Area (PUA) Allocation Policy](https://www.ponomar.net/files/pua_policy.pdf)
  Provides tables of other characters available in fonts.

### I need help!

If you are having difficulties, all questions may be addressed to 
the [SCI-Users mailing list](https://ponomar.net/mailman/listinfo/sci-users_ponomar.net).

