

❯ make deps
sudo apt-get update
sudo apt-get install build-essential emscripten git autotools-dev python3
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
build-essential is already the newest version (12.10ubuntu1).
emscripten is already the newest version (3.1.6~dfsg-7).
git is already the newest version (1:2.43.0-1ubuntu7.3).
autotools-dev is already the newest version (20220109.1).
python3 is already the newest version (3.12.3-0ubuntu2).
The following packages were automatically installed and are no longer required:
  ancient arc bfbtester bluetooth bpfcc-tools bpftrace brotli bruteforce-luks cmospwd comprez crunch cryptmount cupp dact dares dcfldd ddrutility dhcpdump dictconv dictzip disktype
  dmitry dtach erofs-utils ethstatus exiftags fatcat fdupes foremost funcoeszz gcc-13-base:i386 gddrescue gifshuffle gir1.2-appindicator3-0.1 gir1.2-javascriptcoregtk-4.0
  gir1.2-webkit2-4.0 gnokii-common gnome-bluetooth-common heartbleeder hexcompare hexedit horst hping3 hwinfo i965-va-driver:i386 imageindex intel-media-va-driver:i386 ipgrab
  ipv6toolkit jdupes libafflib0t64 libancient2 libavcodec-extra58 libavutil56 libavutil58:i386 libbcg729-0 libbfio1 libbpfcc libcodec2-1.0 libcodec2-1.2:i386
  libcompress-raw-lzma-perl libdav1d5 libdav1d7:i386 libdrm-nouveau2:i386 libdrm-radeon1:i386 libewf2 libfaudio0 libglapi-mesa libglapi-mesa:i386 libgnokii7t64
  libgnome-bluetooth13t64 libgomp1:i386 libgsm1:i386 libhd21t64 libid3tag0 libigdgmm12:i386 libimage-base-bundle-perl libimage-exiftool-perl libimage-info-perl libimlib2t64
  libjack-jackd2-0:i386 libjavascriptcoregtk-4.0-dev libjodycode3t64 libjudydebian1 libllvm17t64 libllvm17t64:i386 libllvm19 libllvm19:i386 libmaa4 libmcrypt4 libnghttp3-3
  libnuma1:i386 libopenjp2-7:i386 libopusfile0 libpe1t64 libperl4-corelibs-perl libportmidi0 librsvg2-2:i386 librsvg2-common:i386 libsdl2-image-2.0-0 libsdl2-mixer-2.0-0
  libsdl2-ttf-2.0-0 libshine3:i386 libsmi2t64 libsnappy1v5:i386 libsoup2.4-dev libsoxr0:i386 libspeexdsp1:i386 libsquashfs1 libstb0t64 libsvtav1enc1d1:i386 libswresample3
  libswresample4:i386 libtsk19t64 libva-drm2:i386 libva-x11-2:i386 libva2:i386 libvdpau1:i386 libvhdi1 libvkd3d-shader1 libvkd3d1 libvmdk1 libvpx7 libwebkit2gtk-4.0-dev
  libwebpmux3:i386 libwireshark-data libwireshark17t64 libwiretap14t64 libwsutil15t64 libx264-163 libx264-164:i386 libx265-199:i386 libx86emu3 libxcb-dri2-0:i386 libxvidcore4:i386
  libzvbi0t64:i386 linux-image-6.8.0-1032-oem linux-modules-6.8.0-1032-oem linux-modules-iwlwifi-6.8.0-1032-oem lltdscan lynis lz4 mblaze mboxgrep mdns-scan membernator memstat
  minizip mpack nasm nast netdiscover ngrep nomarch nstreams nwipe oem-fix-gfx-intel-i915enablepsr oem-somerville-meta openpace packit pcapfix pcaputils pdfcrack pecomato pev
  pixiewps png-definitive-guide pngcheck psrip python3-bpfcc python3-pygame rarcrack readpe reaver ree ruby-addressable ruby-ipaddress ruby-public-suffix ruby-rchardet secure-delete
  sipcrack sipgrep sipvicious sleuthkit sngrep squashfs-tools-ng ssh-audit sslscan stepic sxiv tcpflow tcptrace tcpxtract testdisk tshark ubuntu-oem-keyring ugrep uni2ascii
  vkd3d-compiler weplab wgaelic whatweb wireshark-common wirish wmanx wzip xplot-xplot.org xva-img zpaq
Use 'sudo apt autoremove' to remove them.
0 upgraded, 0 newly installed, 0 to remove and 1 not upgraded.
Cloning into '/home/tgayet/emsdk'...
remote: Enumerating objects: 4574, done.
remote: Counting objects: 100% (37/37), done.
remote: Compressing objects: 100% (22/22), done.
remote: Total 4574 (delta 24), reused 15 (delta 14), pack-reused 4537 (from 2)
Receiving objects: 100% (4574/4574), 2.52 MiB | 16.90 MiB/s, done.
Resolving deltas: 100% (3020/3020), done.
Resolving SDK alias 'latest' to '4.0.15'
Resolving SDK version '4.0.15' to 'sdk-releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'
Installing SDK 'sdk-releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'..
Installing tool 'node-22.16.0-64bit'..
Downloading: /home/tgayet/emsdk/downloads/node-v22.16.0-linux-x64.tar.xz from https://storage.googleapis.com/webassembly/emscripten-releases-builds/deps/node-v22.16.0-linux-x64.tar.xz, 30425588 Bytes
Unpacking '/home/tgayet/emsdk/downloads/node-v22.16.0-linux-x64.tar.xz' to '/home/tgayet/emsdk/node/22.16.0_64bit'
Done installing tool 'node-22.16.0-64bit'.
Installing tool 'releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'..
Downloading: /home/tgayet/emsdk/downloads/b412b6307e541b93dd93f01b61181e15c17302ec-wasm-binaries.tar.xz from https://storage.googleapis.com/webassembly/emscripten-releases-builds/linux/b412b6307e541b93dd93f01b61181e15c17302ec/wasm-binaries.tar.xz, 353229388 Bytes
Unpacking '/home/tgayet/emsdk/downloads/b412b6307e541b93dd93f01b61181e15c17302ec-wasm-binaries.tar.xz' to '/home/tgayet/emsdk/upstream'
Done installing tool 'releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'.
Done installing SDK 'sdk-releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'.
Resolving SDK alias 'latest' to '4.0.15'
Resolving SDK version '4.0.15' to 'sdk-releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit'
Setting the following tools as active:
   node-22.16.0-64bit
   releases-b412b6307e541b93dd93f01b61181e15c17302ec-64bit

Next steps:
- To conveniently access emsdk tools from the command line,
  consider adding the following directories to your PATH:
    /home/tgayet/emsdk
    /home/tgayet/emsdk/upstream/emscripten
- This can be done for the current shell by running:
    source "/home/tgayet/emsdk/emsdk_env.sh"
- Configure emsdk in your shell startup scripts by running:
    echo 'source "/home/tgayet/emsdk/emsdk_env.sh"' >> $HOME/.zprofile
. $HOME/emsdk/emsdk_env.sh
Error: unable to determine 'emsdk' directory. Perhaps you are using a shell or
       environment that this script does not support.

A possible solution is to source this script while in the 'emsdk' directory.
