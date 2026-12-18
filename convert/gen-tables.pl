# Regenerate tables.js from the Lingua::CU sources:
#   perl gen-tables.pl path/to/Lingua/CU/Scripts > tables.js
# Emit an ES module with the HIP and UCS tables, in Tie::IxHash order
# (first insertion fixes position, last assignment wins the value).
use strict; use warnings; use utf8;
binmode STDOUT, ':utf8';
use File::Spec;
# "do" searches only @INC for a relative path, so make the directory absolute.
my $dir = File::Spec->rel2abs(shift // die "usage: perl gen-tables.pl path/to/Lingua/CU/Scripts\n");
sub load {
    my $f = shift;
    my @l = do $f;
    die "Could not read $f: ", ($@ || $!), "\n" if $@ || @l < 2;
    my (@order, %val);
    while (my ($k, $v) = splice @l, 0, 2) {
        push @order, $k unless exists $val{$k};
        $val{$k} = $v;
    }
    return [ map { [$_, $val{$_}] } @order ];
}
sub js {
    my $s = shift;
    return join '', map {
        my $c = ord;
        $c == 0x27 ? "\\'" : $c == 0x5C ? '\\\\' :
        ($c < 0x20 || ($c >= 0x0300 && $c <= 0x036F) || ($c >= 0x0483 && $c <= 0x0489)
         || ($c >= 0x2DE0 && $c <= 0x2DFF) || ($c >= 0xA66F && $c <= 0xA67F)
         || ($c >= 0xA69E && $c <= 0xA69F) || $c == 0x20DD || $c > 0xFFFF || $c >= 0xF8FF && $c <= 0xF8FF
         || $c == 0xFFFD || ($c >= 0x2000 && $c <= 0x200F) || $c == 0x034F || $c == 0x00AD)
            ? sprintf('\\u{%04X}', $c) : $_
    } split //, $s;
}
sub table {
    my ($name, $rows) = @_;
    my $o = "export const $name = [\n";
    $o .= "  ['" . js($_->[0]) . "', '" . js($_->[1]) . "'],\n" for @$rows;
    return $o . "];\n";
}
print "// Generated from Lingua::CU (hipequivs, ucsequivs) by Aleksandr Andreev.\n";
print "// Order matters: the converters build first-match regex alternations from it.\n";
print "// Fixed from hipequivs: E maps to Cyrillic Е; Cyrillic І і pass through (were mapped to Latin).\n\n";
my $hip = load("$dir/hipequivs");
# Fixes to hipequivs: Latin E mapped to itself rather than Cyrillic Е, and Cyrillic
# І і mapped to Latin I i (rows copied from hipequivs_Latn). Cyrillic І і now pass through.
$_->[0] eq "E" and $_->[1] = "\x{0415}" for @$hip;
$hip = [ grep { $_->[0] ne "\x{0406}" && $_->[0] ne "\x{0456}" } @$hip ];
print table('HIP', $hip), "\n";
print table('UCS', load("$dir/ucsequivs"));
